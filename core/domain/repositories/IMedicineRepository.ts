import { MedicineEntity } from '../entities/MedicineEntity';

export interface IMedicineRepository {
    create(name: string, scheduledTimes: Date[]): Promise<MedicineEntity>;
    edit(id: string, name: string, scheduledTimes: Date[]): Promise<void>;
    disable(id: string): Promise<void>;
    fetchActive(): Promise<MedicineEntity[]>;
    watchActive(
        onSuccess: (medications: MedicineEntity[]) => void,
        onError: (error: Error) => void
    ): () => void;
}
