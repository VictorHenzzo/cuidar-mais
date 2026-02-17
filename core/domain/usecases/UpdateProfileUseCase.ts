import { UserEntity } from '../entities/UserEntity';
import { IUserRepository } from '../repositories/IUserRepository';

/**
 * Update Profile Use Case
 *
 * Updates the currently authenticated user's profile information (name and/or picture).
 * Returns the updated user on success.
 */
export class UpdateProfileUseCase {
    constructor(private userRepository: IUserRepository) { }

    /**
     * Execute profile update
     *
     * Updates the currently authenticated user's profile.
     * Uses the authenticated user's ID automatically for security.
     *
     * @param name - Updated name (optional)
     * @param picture - Updated picture in base64 (optional)
     * @returns Promise with the updated User
     * @throws Error if update fails or user not authenticated
     */
    async execute(name?: string, picture?: string): Promise<UserEntity> {
        return this.userRepository.updateProfile(name, picture);
    }
}
