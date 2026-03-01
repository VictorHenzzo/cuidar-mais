import { UserEntity } from '../entities/UserEntity';
import { IUserRepository } from '../repositories/IUserRepository';

export class SignInUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(email: string, password: string): Promise<UserEntity> {
        return this.userRepository.signIn(email, password);
    }
}
