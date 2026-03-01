import { FirebaseDailyDoseScheduleRepository } from '@data/repositories/FirebaseDailyDoseScheduleRepository';
import { FirebaseMedicineRepository } from '@data/repositories/FirebaseMedicineRepository';
import { FirebaseUserRepository } from '@data/repositories/FirebaseUserRepository';
import { IDailyDoseScheduleRepository } from '@domain/repositories/IDailyDoseScheduleRepository';
import { IMedicineRepository } from '@domain/repositories/IMedicineRepository';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { CreateMedicineUseCase } from '@domain/usecases/CreateMedicineUseCase';
import { DisableMedicineUseCase } from '@domain/usecases/DisableMedicineUseCase';
import { EditMedicineUseCase } from '@domain/usecases/EditMedicineUseCase';
import { FetchActiveMedicinesUseCase } from '@domain/usecases/FetchActiveMedicinesUseCase';
import { GetCurrentUserUseCase } from '@domain/usecases/GetCurrentUserUseCase';
import { MarkDoseAsTakenUseCase } from '@domain/usecases/MarkDoseAsTakenUseCase';
import { SignInUseCase } from '@domain/usecases/SignInUseCase';
import { SignOutUseCase } from '@domain/usecases/SignOutUseCase';
import { SignUpUseCase } from '@domain/usecases/SignUpUseCase';
import { UpdateProfileUseCase } from '@domain/usecases/UpdateProfileUseCase';
import { WatchActiveMedicinesUseCase } from '@domain/usecases/WatchActiveMedicinesUseCase';
import { WatchTodayScheduleUseCase } from '@domain/usecases/WatchTodayScheduleUseCase';

export class ServiceLocator {
    private static userRepository: IUserRepository;
    private static medicineRepository: IMedicineRepository;
    private static dailyDoseScheduleRepository: IDailyDoseScheduleRepository;

    private static getUserRepository(): IUserRepository {
        if (!this.userRepository) {
            this.userRepository = new FirebaseUserRepository();
        }
        return this.userRepository;
    }

    private static getMedicineRepository(): IMedicineRepository {
        if (!this.medicineRepository) {
            this.medicineRepository = new FirebaseMedicineRepository();
        }
        return this.medicineRepository;
    }

    private static getDailyDoseScheduleRepository(): IDailyDoseScheduleRepository {
        if (!this.dailyDoseScheduleRepository) {
            this.dailyDoseScheduleRepository = new FirebaseDailyDoseScheduleRepository(this.getMedicineRepository());
        }
        return this.dailyDoseScheduleRepository;
    }

    // Auth use cases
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

    static getGetCurrentUserUseCase(): GetCurrentUserUseCase {
        return new GetCurrentUserUseCase(this.getUserRepository());
    }

    // Medicine use cases
    static getFetchActiveMedicinesUseCase(): FetchActiveMedicinesUseCase {
        return new FetchActiveMedicinesUseCase(this.getMedicineRepository());
    }

    static getCreateMedicineUseCase(): CreateMedicineUseCase {
        return new CreateMedicineUseCase(
            this.getMedicineRepository(),
            this.getDailyDoseScheduleRepository()
        );
    }

    static getEditMedicineUseCase(): EditMedicineUseCase {
        return new EditMedicineUseCase(this.getMedicineRepository());
    }

    static getDisableMedicineUseCase(): DisableMedicineUseCase {
        return new DisableMedicineUseCase(this.getMedicineRepository());
    }

    // Schedule use cases
    static getWatchTodayScheduleUseCase(): WatchTodayScheduleUseCase {
        return new WatchTodayScheduleUseCase(this.getDailyDoseScheduleRepository());
    }

    static getWatchActiveMedicinesUseCase(): WatchActiveMedicinesUseCase {
        return new WatchActiveMedicinesUseCase(this.getMedicineRepository());
    }

    static getMarkDoseAsTakenUseCase(): MarkDoseAsTakenUseCase {
        return new MarkDoseAsTakenUseCase(this.getDailyDoseScheduleRepository());
    }
}
