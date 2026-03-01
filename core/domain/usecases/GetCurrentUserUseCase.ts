import { UserEntity } from '@domain/entities/UserEntity';
import { IUserRepository } from '@domain/repositories/IUserRepository';

export class GetCurrentUserUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(): Promise<UserEntity | null> {
        return this.userRepository.getCurrentUser();
    }
}
