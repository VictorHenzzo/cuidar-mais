import { UserEntity } from '../entities/UserEntity';
import { IUserRepository } from '../repositories/IUserRepository';

export class UpdateProfileUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(name?: string, picture?: string): Promise<UserEntity> {
        return this.userRepository.updateProfile(name, picture);
    }
}
