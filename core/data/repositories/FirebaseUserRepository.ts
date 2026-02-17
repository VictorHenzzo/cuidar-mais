import { UserEntity } from '@domain/entities/UserEntity';
import { IUserRepository } from '@domain/repositories/IUserRepository';
import { firebaseAuth, firebaseFirestore } from '@infrastructure/firebase/config';
import {
    createUserWithEmailAndPassword,
    User as FirebaseUser,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export class FirebaseUserRepository implements IUserRepository {
    private tableName = 'users';

    async signUp(email: string, password: string, name?: string): Promise<UserEntity> {
        try {
            const userCredential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
            const firebaseUser = userCredential.user;
            const user = new UserEntity(firebaseUser.uid, email, name || null, null);
            const userDocRef = doc(firebaseFirestore, this.tableName, firebaseUser.uid);
            await setDoc(userDocRef, {
                id: user.id,
                email: user.email,
                name: user.name,
                picture: user.picture,
                createdAt: new Date().toISOString(),
            });

            return user;
        } catch (error: any) {
            throw new Error(`Sign up failed: ${error.message}`);
        }
    }

    async signIn(email: string, password: string): Promise<UserEntity> {
        try {
            const userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password);
            const firebaseUser = userCredential.user;
            const userDocRef = doc(firebaseFirestore, this.tableName, firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                throw new Error('User data not found');
            }

            const userData = userDoc.data();
            return new UserEntity(userData.id, userData.email, userData.name, userData.picture);
        } catch (error: any) {
            throw new Error(`Sign in failed: ${error.message}`);
        }
    }

    async signOut(): Promise<void> {
        try {
            await signOut(firebaseAuth);
        } catch (error: any) {
            throw new Error(`Sign out failed: ${error.message}`);
        }
    }

    async getCurrentUser(): Promise<UserEntity | null> {
        return new Promise((resolve, reject) => {
            const unsubscribe = onAuthStateChanged(
                firebaseAuth,
                async (firebaseUser: FirebaseUser | null) => {
                    try {
                        if (!firebaseUser) {
                            resolve(null);
                            return;
                        }

                        // Retrieve user data from Firestore
                        const userDocRef = doc(firebaseFirestore, this.tableName, firebaseUser.uid);
                        const userDoc = await getDoc(userDocRef);

                        if (!userDoc.exists()) {
                            resolve(null);
                            return;
                        }

                        const userData = userDoc.data();
                        const user = new UserEntity(userData.id, userData.email, userData.name, userData.picture);
                        resolve(user);
                    } catch (error: any) {
                        reject(new Error(`Failed to get current user: ${error.message}`));
                    } finally {
                        unsubscribe();
                    }
                }
            );
        });
    }

    async updateProfile(name?: string, picture?: string): Promise<UserEntity> {
        try {
            const currentUser = firebaseAuth.currentUser;
            if (!currentUser) {
                throw new Error('No authenticated user');
            }

            const userDocRef = doc(firebaseFirestore, 'users', currentUser.uid);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                throw new Error('User not found');
            }

            const userData = userDoc.data();
            const updatedData = {
                name: name !== undefined ? name : userData.name,
                picture: picture !== undefined ? picture : userData.picture,
                updatedAt: new Date().toISOString(),
            };
            await setDoc(userDocRef, updatedData, { merge: true });
            return new UserEntity(userData.id, userData.email, updatedData.name, updatedData.picture);
        } catch (error: any) {
            throw new Error(`Profile update failed: ${error.message}`);
        }
    }
}
