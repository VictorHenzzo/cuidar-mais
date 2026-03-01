import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';

export class CreateMedicineUseCase {
    constructor(private repository: IMedicineRepository) { }

    async execute(name: string, scheduledTimes: Date[]): Promise<MedicineEntity> {
        return this.repository.create(name, scheduledTimes);
    }
}
