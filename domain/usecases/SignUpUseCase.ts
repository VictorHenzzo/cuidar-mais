import { UserEntity } from '@domain/entities/UserEntity';
import { IUserRepository } from '@domain/repositories/IUserRepository';

/**
 * Sign Up Use Case
 *
 * Creates a new user account with email and password.
 * Returns the newly created user on success.
 */
export class SignUpUseCase {
    constructor(private userRepository: IUserRepository) { }

    /**
     * Execute sign up
     *
     * @param email - User's email
     * @param password - User's password
     * @param name - User's name (optional)
     * @returns Promise with the newly created User
     * @throws Error if user already exists or sign up fails
     */
    async execute(email: string, password: string, name?: string): Promise<UserEntity> {
        return this.userRepository.signUp(email, password, name);
    }
}
