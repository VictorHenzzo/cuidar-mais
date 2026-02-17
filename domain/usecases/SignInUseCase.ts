import { UserEntity } from '@domain/entities/UserEntity';
import { IUserRepository } from '@domain/repositories/IUserRepository';


/**
 * Sign In Use Case
 *
 * Authenticates a user with email and password.
 * Returns the authenticated user on success.
 */
export class SignInUseCase {
    constructor(private userRepository: IUserRepository) { }

    /**
     * Execute sign in
     *
     * @param email - User's email
     * @param password - User's password
     * @returns Promise with the authenticated User
     * @throws Error if credentials are invalid or sign in fails
     */
    async execute(email: string, password: string): Promise<UserEntity> {
        return this.userRepository.signIn(email, password);
    }
}
