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

/**
 * Firebase User Repository Implementation
 *
 * Implements the IUserRepository interface using Firebase Auth and Firestore.
 */
export class FirebaseUserRepository implements IUserRepository {
    /**
     * Sign up a new user
     *
     * Creates a new Firebase Auth user and stores user data in Firestore.
     */
    async signUp(email: string, password: string, name?: string): Promise<UserEntity> {
        try {
            // Create Firebase Auth user
            const userCredential = await createUserWithEmailAndPassword(firebaseAuth, email, password);
            const firebaseUser = userCredential.user;

            // Create UserEntity
            const user = new UserEntity(firebaseUser.uid, email, name || null, null);

            // Store user data in Firestore
            const userDocRef = doc(firebaseFirestore, 'users', firebaseUser.uid);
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

    /**
     * Sign in existing user
     *
     * Authenticates user with Firebase Auth and retrieves user data from Firestore.
     */
    async signIn(email: string, password: string): Promise<UserEntity> {
        try {
            // Sign in with Firebase Auth
            const userCredential = await signInWithEmailAndPassword(firebaseAuth, email, password);
            const firebaseUser = userCredential.user;

            // Retrieve user data from Firestore
            const userDocRef = doc(firebaseFirestore, 'users', firebaseUser.uid);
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

    /**
     * Sign out current user
     *
     * Signs out the currently authenticated user from Firebase Auth.
     */
    async signOut(): Promise<void> {
        try {
            await signOut(firebaseAuth);
        } catch (error: any) {
            throw new Error(`Sign out failed: ${error.message}`);
        }
    }

    /**
     * Get current authenticated user
     *
     * Returns the current user if authenticated, null otherwise.
     */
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
                        const userDocRef = doc(firebaseFirestore, 'users', firebaseUser.uid);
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

    /**
     * Update user profile
     *
     * Updates user name and/or picture in Firestore.
     */
    async updateProfile(userId: string, name?: string, picture?: string): Promise<UserEntity> {
        try {
            // Get current user data
            const userDocRef = doc(firebaseFirestore, 'users', userId);
            const userDoc = await getDoc(userDocRef);

            if (!userDoc.exists()) {
                throw new Error('User not found');
            }

            const userData = userDoc.data();

            // Update only provided fields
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
