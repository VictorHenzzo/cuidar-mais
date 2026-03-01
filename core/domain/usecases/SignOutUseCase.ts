import { IUserRepository } from '../repositories/IUserRepository';

export class SignOutUseCase {
    constructor(private userRepository: IUserRepository) { }

    async execute(): Promise<void> {
        return this.userRepository.signOut();
    }
}
