import { MedicineEntity } from '../entities/MedicineEntity';
import { IMedicineRepository } from '../repositories/IMedicineRepository';

export class WatchActiveMedicinesUseCase {
    constructor(private medicineRepository: IMedicineRepository) { }

    execute(
        onSuccess: (medicines: MedicineEntity[]) => void,
        onError: (error: Error) => void
    ): () => void {
        return this.medicineRepository.watchActive(onSuccess, onError);
    }
}
