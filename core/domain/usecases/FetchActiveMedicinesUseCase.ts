import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';

export class FetchActiveMedicinesUseCase {
    constructor(private repository: IMedicineRepository) { }

    async execute(): Promise<MedicineEntity[]> {
        return this.repository.fetchActive();
    }
}
