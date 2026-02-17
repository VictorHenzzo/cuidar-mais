import { UserEntity } from '../entities/UserEntity';

export interface IUserRepository {
    signUp(email: string, password: string, name?: string): Promise<UserEntity>;
    signIn(email: string, password: string): Promise<UserEntity>;
    signOut(): Promise<void>;
    getCurrentUser(): Promise<UserEntity | null>;
    updateProfile(name?: string, picture?: string): Promise<UserEntity>;
}
