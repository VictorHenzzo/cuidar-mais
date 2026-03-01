import { IDailyDoseScheduleRepository } from '../repositories/IDailyDoseScheduleRepository';

export class MarkDoseAsTakenUseCase {
    constructor(private dailyDoseScheduleRepository: IDailyDoseScheduleRepository) { }

    async execute(scheduleId: string, medicineId: string, doseId: string): Promise<void> {
        return this.dailyDoseScheduleRepository.markDoseAsTaken(scheduleId, medicineId, doseId);
    }
}
