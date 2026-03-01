import { UserEntity } from '../entities/UserEntity';
import { IUserRepository } from '../repositories/IUserRepository';

export class SignUpUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(email: string, password: string, name?: string): Promise<UserEntity> {
        return this.userRepository.signUp(email, password, name);
    }
}
