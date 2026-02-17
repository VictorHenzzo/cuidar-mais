import { FirebaseUserRepository } from '@data/repositories/FirebaseUserRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { SignInUseCase } from '@domain/usecases/SignInUseCase';
import { SignOutUseCase } from '@domain/usecases/SignOutUseCase';
import { SignUpUseCase } from '@domain/usecases/SignUpUseCase';

/**
 * Service Locator
 *
 * Manages singleton instances and provides factory methods for use cases.
 * This implements the Service Locator pattern for dependency injection.
 */
export class ServiceLocator {
    private static userRepository: IUserRepository;

    /**
     * Get or create the user repository singleton
     */
    private static getUserRepository(): IUserRepository {
        if (!this.userRepository) {
            this.userRepository = new FirebaseUserRepository();
        }
        return this.userRepository;
    }

    /**
     * Factory method to create SignUpUseCase
     */
    static getSignUpUseCase(): SignUpUseCase {
        return new SignUpUseCase(this.getUserRepository());
    }

    /**
     * Factory method to create SignInUseCase
     */
    static getSignInUseCase(): SignInUseCase {
        return new SignInUseCase(this.getUserRepository());
    }

    /**
     * Factory method to create SignOutUseCase
     */
    static getSignOutUseCase(): SignOutUseCase {
        return new SignOutUseCase(this.getUserRepository());
    }
}
