import { Timestamp } from 'firebase/firestore';

export enum DoseStatus {
    PENDING,
    TAKEN
}

export class Dose {
    constructor(
        readonly id: string,
        readonly userId: string,
        readonly medicineId: string,
        readonly scheduledTime: Date,
        public doseStatus: DoseStatus = DoseStatus.PENDING,
        public takenAt: Date | null = null
    ) { }

    markAsTaken(): void {
        this.doseStatus = DoseStatus.TAKEN;
        this.takenAt = new Date();
    }

    toFirestoreMap(): Record<string, any> {
        return {
            id: this.id,
            userId: this.userId,
            medicineId: this.medicineId,
            scheduledTime: this.scheduledTime,
            doseStatus: DoseStatus[this.doseStatus],
            takenAt: this.takenAt,
        };
    }

    static fromFirestore(data: any): Dose {
        return new Dose(
            data.id,
            data.userId,
            data.medicineId,
            data.scheduledTime instanceof Timestamp ? data.scheduledTime.toDate() : data.scheduledTime,
            DoseStatus[data.doseStatus as keyof typeof DoseStatus] ?? DoseStatus.PENDING,
            data.takenAt ? (data.takenAt instanceof Timestamp ? data.takenAt.toDate() : data.takenAt) : null
        );
    }
}

export class MedicineWithDoses {
    constructor(
        readonly medicineId: string,
        readonly doses: Dose[]
    ) { }

    toFirestoreMap(): Record<string, any> {
        return {
            medicineId: this.medicineId,
            doses: this.doses.map(dose => dose.toFirestoreMap()),
        };
    }

    static fromFirestore(data: any): MedicineWithDoses {
        return new MedicineWithDoses(
            data.medicineId,
            (data.doses || []).map((doseData: any) => Dose.fromFirestore(doseData))
        );
    }
}

export class DailyDoseScheduleEntity {
    constructor(
        readonly id: string,
        readonly userId: string,
        readonly date: Date,
        readonly medicineDoses: MedicineWithDoses[]
    ) { }

    toFirestoreMap(): Record<string, any> {
        return {
            id: this.id,
            userId: this.userId,
            date: this.date,
            medicineDoses: this.medicineDoses.map(medicine => medicine.toFirestoreMap()),
        };
    }

    static fromFirestore(data: any): DailyDoseScheduleEntity {
        return new DailyDoseScheduleEntity(
            data.id,
            data.userId,
            data.date instanceof Timestamp ? data.date.toDate() : data.date,
            (data.medicineDoses || []).map((medicineData: any) => MedicineWithDoses.fromFirestore(medicineData))
        );
    }
}