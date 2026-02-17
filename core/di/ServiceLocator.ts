import { FirebaseUserRepository } from '@data/repositories/FirebaseUserRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { SignInUseCase } from '@domain/usecases/SignInUseCase';
import { SignOutUseCase } from '@domain/usecases/SignOutUseCase';
import { SignUpUseCase } from '@domain/usecases/SignUpUseCase';
import { UpdateProfileUseCase } from '@domain/usecases/UpdateProfileUseCase';

/**
 * Service Locator
 *
 * Manages singleton instances and provides factory methods for use cases.
 * This implements the Service Locator pattern for dependency injection.
 */
export class ServiceLocator {
    private static userRepository: IUserRepository;

    private static getUserRepository(): IUserRepository {
        if (!this.userRepository) {
            this.userRepository = new FirebaseUserRepository();
        }
        return this.userRepository;
    }

    static getSignUpUseCase(): SignUpUseCase {
        return new SignUpUseCase(this.getUserRepository());
    }

    static getSignInUseCase(): SignInUseCase {
        return new SignInUseCase(this.getUserRepository());
    }

    static getSignOutUseCase(): SignOutUseCase {
        return new SignOutUseCase(this.getUserRepository());
    }

    static getUpdateProfileUseCase(): UpdateProfileUseCase {
        return new UpdateProfileUseCase(this.getUserRepository());
    }
}
