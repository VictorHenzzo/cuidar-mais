import { Timestamp } from 'firebase/firestore';

export class MedicineEntity {
    constructor(
        readonly id: string,
        readonly userId: string,
        readonly name: string,
        readonly scheduledTimes: Date[],
        readonly isActive: boolean = true,
        readonly createdAt: Date = new Date(),
    ) { }

    toFirestoreMap(): Record<string, any> {
        return {
            id: this.id,
            userId: this.userId,
            name: this.name,
            scheduledTimes: this.scheduledTimes,
            isActive: this.isActive,
            createdAt: this.createdAt,
        };
    }

    static fromFirestore(data: any): MedicineEntity {
        return new MedicineEntity(
            data.id,
            data.userId,
            data.name,
            (data.scheduledTimes || []).map((time: any) => {
                if (time instanceof Date) return time;
                if (time instanceof Timestamp) return time.toDate();
                if (time && typeof time.toDate === 'function') return time.toDate();
                return new Date(time);
            }),
            data.isActive !== false,
            data.createdAt instanceof Timestamp ? data.createdAt.toDate() : (data.createdAt instanceof Date ? data.createdAt : new Date(data.createdAt || Date.now()))
        );
    }
}