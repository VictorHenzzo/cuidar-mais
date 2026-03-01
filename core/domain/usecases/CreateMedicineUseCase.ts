import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { IDailyDoseScheduleRepository } from '@domain/repositories/IDailyDoseScheduleRepository';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';

export class CreateMedicineUseCase {
    constructor(
        private repository: IMedicineRepository,
        private dailyDoseScheduleRepository: IDailyDoseScheduleRepository
    ) { }

    async execute(name: string, scheduledTimes: Date[]): Promise<MedicineEntity> {
        const medicine = await this.repository.create(name, scheduledTimes);
        await this.dailyDoseScheduleRepository.addMedicineToTodaySchedule(medicine);
        return medicine;
    }
}
