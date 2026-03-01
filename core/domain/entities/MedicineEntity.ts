export class MedicineEntity {
    constructor(
        readonly id: string,
        readonly userId: string,
        readonly name: string,
        readonly scheduledTimes: Date[],
        readonly isActive: boolean = true,
        readonly createdAt: Date = new Date(),
    ) { }
}