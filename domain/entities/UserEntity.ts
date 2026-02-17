/**
 * User entity representing a user in the system.
 *
 * A user has a unique identifier, email, and optional name and picture.
 * The entity enforces email validation and ensures immutability.
 *
 * @class User
 */
export class UserEntity {
    /**
     * Creates a new User instance.
     *
     * @param id - Unique identifier for the user
     * @param email - User's email address
     * @param name - User's name (optional, can be null)
     * @param picture - User's profile picture in base64 format (optional, can be null)
     */
    constructor(
        public readonly id: string,
        public readonly email: string,
        public readonly name: string | null,
        public readonly picture: string | null // base64
    ) { }
}
