import { DailyDoseScheduleEntity } from '../entities/DailyDoseScheduleEntity';
import { MedicineEntity } from '../entities/MedicineEntity';

export interface IDailyDoseScheduleRepository {
    createTodayScheduleIfMissing(): Promise<void>;
    addMedicineToTodaySchedule(medicine: MedicineEntity): Promise<void>;

    watchTodaySchedule(
        onSuccess: (schedule: DailyDoseScheduleEntity | null) => void,
        onError: (error: Error) => void
    ): () => void;
}
