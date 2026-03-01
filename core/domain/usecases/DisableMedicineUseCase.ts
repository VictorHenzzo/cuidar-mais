import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';

export class DisableMedicineUseCase {
    constructor(private repository: IMedicineRepository) { }

    async execute(id: string): Promise<void> {
        return this.repository.disable(id);
    }
}
