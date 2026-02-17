import { IUserRepository } from '@domain/repositories/IUserRepository';

/**
 * Sign Out Use Case
 *
 * Logs out the currently authenticated user.
 */
export class SignOutUseCase {
    constructor(private userRepository: IUserRepository) { }

    /**
     * Execute sign out
     *
     * @returns Promise that resolves when sign out is complete
     * @throws Error if sign out fails
     */
    async execute(): Promise<void> {
        return this.userRepository.signOut();
    }
}
