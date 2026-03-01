import { DailyDoseScheduleEntity } from '@domain/entities/DailyDoseScheduleEntity';
import { IDailyDoseScheduleRepository } from '@domain/repositories/IDailyDoseScheduleRepository';

export class WatchTodayScheduleUseCase {
    constructor(private repository: IDailyDoseScheduleRepository) { }

    execute(
        onSuccess: (schedule: DailyDoseScheduleEntity | null) => void,
        onError: (error: Error) => void
    ): () => void {
        return this.repository.watchTodaySchedule(onSuccess, onError);
    }
}
