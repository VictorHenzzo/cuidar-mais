import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';

export class EditMedicineUseCase {
    constructor(private repository: IMedicineRepository) { }

    async execute(id: string, name: string, scheduledTimes: Date[]): Promise<void> {
        return this.repository.edit(id, name, scheduledTimes);
    }
}
