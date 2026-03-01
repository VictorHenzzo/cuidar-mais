import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';
import { getAuth } from 'firebase/auth';
import { collection, doc, getDocs, getFirestore, limit, onSnapshot, query, setDoc, updateDoc, where } from 'firebase/firestore';

export class FirebaseMedicineRepository implements IMedicineRepository {
    private firestore = getFirestore();
    private auth = getAuth();
    private collectionName = 'medicines';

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

    async create(name: string, scheduledTimes: Date[]): Promise<MedicineEntity> {
        const userId = this.getCurrentUserId();
        try {
            const medicineId = this.generateId();
            const medicineDocRef = doc(this.firestore, this.collectionName, medicineId);
            const createdAt = new Date();
            await setDoc(medicineDocRef, {
                id: medicineId,
                userId,
                name,
                scheduledTimes,
                isActive: true,
                createdAt,
            });

            return new MedicineEntity(
                medicineId,
                userId,
                name,
                scheduledTimes,
                true,
                createdAt
            );
        } catch (error) {
            throw error instanceof Error ? error : new Error('Failed to create medication');
        }
    }

    async edit(id: string, name: string, scheduledTimes: Date[]): Promise<void> {
        try {
            const userId = this.getCurrentUserId();
            const q = query(
                collection(this.firestore, this.collectionName),
                where('id', '==', id),
                where('userId', '==', userId),
                limit(1)
            );
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                throw new Error('Medication not found');
            }

            const docRef = querySnapshot.docs[0].ref;
            await updateDoc(docRef, {
                name,
                scheduledTimes,
                updatedAt: new Date(),
            });
        } catch (error) {
            throw error instanceof Error ? error : new Error('Failed to edit medication');
        }
    }

    async disable(id: string): Promise<void> {
        try {
            const userId = this.getCurrentUserId();
            const q = query(
                collection(this.firestore, this.collectionName),
                where('id', '==', id),
                where('userId', '==', userId),
                limit(1)
            );
            const querySnapshot = await getDocs(q);

            if (querySnapshot.empty) {
                throw new Error('Medication not found');
            }

            const docRef = querySnapshot.docs[0].ref;
            await updateDoc(docRef, {
                isActive: false,
                disabledAt: new Date(),
            });
        } catch (error) {
            throw error instanceof Error ? error : new Error('Failed to disable medication');
        }
    }

    async fetchActive(): Promise<MedicineEntity[]> {
        try {
            const userId = this.getCurrentUserId();
            const q = query(
                collection(this.firestore, this.collectionName),
                where('userId', '==', userId),
                where('isActive', '==', true)
            );
            const querySnapshot = await getDocs(q);

            return querySnapshot.docs.map(doc => {
                const data = doc.data();
                return new MedicineEntity(
                    data.id,
                    data.userId,
                    data.name,
                    (data.scheduledTimes || []).map((time: any) => {
                        if (time instanceof Date) return time;
                        if (time && typeof time.toDate === 'function') return time.toDate();
                        return new Date(time);
                    }),
                    data.isActive !== false,
                    data.createdAt,
                );
            });
        } catch (error) {
            throw error instanceof Error ? error : new Error('Failed to fetch medications');
        }
    }

    watchActive(
        onSuccess: (medications: MedicineEntity[]) => void,
        onError: (error: Error) => void
    ): () => void {
        try {
            const userId = this.getCurrentUserId();
            const q = query(
                collection(this.firestore, this.collectionName),
                where('userId', '==', userId),
                where('isActive', '==', true)
            );

            const unsubscribe = onSnapshot(
                q,
                (querySnapshot) => {
                    const medications = querySnapshot.docs.map(doc => {
                        const data = doc.data();
                        return new MedicineEntity(
                            data.id,
                            data.userId,
                            data.name,
                            (data.scheduledTimes || []).map((time: any) => {
                                if (time instanceof Date) return time;
                                if (time && typeof time.toDate === 'function') return time.toDate();
                                return new Date(time);
                            }),
                            data.isActive !== false,
                            data.createdAt instanceof Date ? data.createdAt : new Date(data.createdAt || Date.now())
                        );
                    });
                    onSuccess(medications);
                },
                (error) => onError(error instanceof Error ? error : new Error(String(error)))
            );

            return unsubscribe;
        } catch (error) {
            onError(error instanceof Error ? error : new Error('Failed to watch medications'));
            return () => { };
        }
    }
}
