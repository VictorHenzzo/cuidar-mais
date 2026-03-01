import { DailyDoseScheduleEntity, Dose, DoseStatus, MedicineWithDoses } from '@domain/entities/DailyDoseScheduleEntity';
import { MedicineEntity } from '@domain/entities/MedicineEntity';
import { IDailyDoseScheduleRepository } from '@domain/repositories/IDailyDoseScheduleRepository';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';
import { getAuth } from 'firebase/auth';
import { collection, doc, DocumentData, getDocs, getFirestore, limit, onSnapshot, query, Query, setDoc, updateDoc, where } from 'firebase/firestore';

export class FirebaseDailyDoseScheduleRepository implements IDailyDoseScheduleRepository {
    constructor(
        private medicineRepository: IMedicineRepository,
    ) { }

    private firestore = getFirestore();
    private auth = getAuth();
    private collectionName = 'daily_dose_schedules';

    private getCurrentUserId(): string {
        const user = this.auth.currentUser;
        if (!user) {
            throw new Error('User not authenticated');
        }
        return user.uid;
    }

    private generateId(): string {
        return doc(collection(this.firestore, this.collectionName)).id;
    }

    private builFindScheduleQueryForToday(userId: string, date: Date): Query<DocumentData, DocumentData> {
        return query(
            collection(this.firestore, this.collectionName),
            where('userId', '==', userId),
            where('date', '==', date),
            limit(1)
        );
    }

    private createDosesForMedicine(medicine: MedicineEntity, userId: string, todayStart: Date): Dose[] {
        const medicineCreatedAt = medicine.createdAt;

        return medicine.scheduledTimes
            .map((scheduledTime) => {
                const todayScheduledTime = new Date(
                    todayStart.getFullYear(),
                    todayStart.getMonth(),
                    todayStart.getDate(),
                    scheduledTime.getHours(),
                    scheduledTime.getMinutes(),
                    scheduledTime.getSeconds(),
                    scheduledTime.getMilliseconds()
                );

                return new Dose(
                    this.generateId(),
                    userId,
                    medicine.id,
                    todayScheduledTime,
                    DoseStatus.PENDING,
                    null
                );
            })
            .filter((dose) => dose.scheduledTime.getTime() >= medicineCreatedAt.getTime());
    }

    async createTodayScheduleIfMissing(): Promise<void> {
        const userId = this.getCurrentUserId();
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);

        const scheduleQuery = this.builFindScheduleQueryForToday(userId, todayStart);
        const existingSchedule = await getDocs(scheduleQuery);
        if (!existingSchedule.empty) {
            return;
        }

        const medicines = await this.medicineRepository.fetchActive();

        const medicineDoses = medicines.map((medicine) => {
            const doses = this.createDosesForMedicine(medicine, userId, todayStart);
            return new MedicineWithDoses(medicine.id, doses);
        });

        const scheduleId = this.generateId();
        const schedule = new DailyDoseScheduleEntity(scheduleId, userId, todayStart, medicineDoses);

        await setDoc(doc(this.firestore, this.collectionName, scheduleId), schedule.toFirestoreMap());
    }

    async addMedicineToTodaySchedule(medicine: MedicineEntity): Promise<void> {
        const userId = this.getCurrentUserId();
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);

        if (medicine.userId !== userId) {
            throw new Error('Medicine does not belong to current user');
        }

        const scheduleQuery = this.builFindScheduleQueryForToday(userId, todayStart);

        const scheduleSnapshot = await getDocs(scheduleQuery);
        if (scheduleSnapshot.empty) {
            return;
        }

        const scheduleDoc = scheduleSnapshot.docs[0];
        const scheduleData = scheduleDoc.data();
        const existingMedicineDoses = scheduleData.medicineDoses || [];

        const alreadyExists = existingMedicineDoses.some((item: any) => item.medicineId === medicine.id);
        if (alreadyExists) {
            return;
        }

        const doses = this.createDosesForMedicine(medicine, userId, todayStart);

        const medicineWithDoses = new MedicineWithDoses(medicine.id, doses).toFirestoreMap();

        await updateDoc(scheduleDoc.ref, {
            medicineDoses: [...existingMedicineDoses, medicineWithDoses],
        });
    }

    watchTodaySchedule(
        onSuccess: (schedule: DailyDoseScheduleEntity | null) => void,
        onError: (error: Error) => void
    ): () => void {
        try {
            const userId = this.getCurrentUserId();
            const todayStart = new Date();
            todayStart.setHours(0, 0, 0, 0);

            this.createTodayScheduleIfMissing().catch((error) => {
                onError(error instanceof Error ? error : new Error('Failed to create today schedule'));
            });

            const scheduleQuery = this.builFindScheduleQueryForToday(userId, todayStart);

            return onSnapshot(
                scheduleQuery,
                (snapshot) => {
                    if (snapshot.empty) {
                        onSuccess(null);
                        return;
                    }

                    const data = snapshot.docs[0].data();
                    onSuccess(DailyDoseScheduleEntity.fromFirestore(data));
                },
                (error) => onError(error instanceof Error ? error : new Error(String(error)))
            );
        } catch (error) {
            onError(error instanceof Error ? error : new Error('Failed to watch today schedule'));
            return () => { };
        }
    }

    async markDoseAsTaken(scheduleId: string, medicineId: string, doseId: string): Promise<void> {
        try {
            const userId = this.getCurrentUserId();
            const scheduleSnapshot = await getDocs(
                query(
                    collection(this.firestore, this.collectionName),
                    where('id', '==', scheduleId),
                    where('userId', '==', userId),
                    limit(1)
                )
            );

            if (scheduleSnapshot.empty) {
                throw new Error('Schedule not found');
            }

            const scheduleDoc = scheduleSnapshot.docs[0];
            const data = scheduleDoc.data();
            const schedule = DailyDoseScheduleEntity.fromFirestore(data);

            schedule.medicineDoses.forEach((medicineWithDoses) => {
                if (medicineWithDoses.medicineId === medicineId) {
                    medicineWithDoses.doses.forEach((dose) => {
                        if (dose.id === doseId) {
                            dose.markAsTaken();
                        }
                    });
                }
            });

            await updateDoc(scheduleDoc.ref, schedule.toFirestoreMap());
        } catch (error) {
            throw error instanceof Error ? error : new Error('Failed to mark dose as taken');
        }
    }
}
