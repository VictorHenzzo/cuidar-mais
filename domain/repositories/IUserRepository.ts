import { UserEntity } from '@domain/entities/UserEntity';
/**
 * User Repository Interface
 *
 * Defines contracts for user data access operations.
 * Implementations should handle Firebase/database interactions.
 */
export interface IUserRepository {
    /**
     * Sign up a new user
     *
     * @param email - User's email
     * @param password - User's password
     * @param name - User's name (optional)
     * @returns Promise with the created User
     * @throws Error if sign up fails
     */
    signUp(email: string, password: string, name?: string): Promise<UserEntity>;

    /**
     * Sign in existing user
     *
     * @param email - User's email
     * @param password - User's password
     * @returns Promise with the authenticated User
     * @throws Error if credentials are invalid
     */
    signIn(email: string, password: string): Promise<UserEntity>;

    /**
     * Sign out current user
     *
     * @returns Promise that resolves when sign out is complete
     * @throws Error if sign out fails
     */
    signOut(): Promise<void>;

    /**
     * Get current authenticated user
     *
     * @returns Promise with the current User or null if not authenticated
     */
    getCurrentUser(): Promise<UserEntity | null>;

    /**
     * Update user profile
     *
     * @param userId - User's ID
     * @param name - Updated name (optional)
     * @param picture - Updated picture in base64 (optional)
     * @returns Promise with the updated User
     * @throws Error if update fails
     */
    updateProfile(userId: string, name?: string, picture?: string): Promise<UserEntity>;
}
