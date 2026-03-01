import { Routes } from '@/constants/routes';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { UserEntity } from '@domain/entities/UserEntity';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const router = useRouter();
    const [user, setUser] = useState<UserEntity | null>(null);
    const [loading, setLoading] = useState(true);

    const loadCurrentUser = useCallback(async () => {
        try {
            setLoading(true);
            const getCurrentUserUseCase = ServiceLocator.getGetCurrentUserUseCase();
            const currentUser = await getCurrentUserUseCase.execute();
            setUser(currentUser);
        } catch (error) {
            Alert.alert('Erro', 'Falha ao carregar perfil do usuário.');
        } finally {
            setLoading(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadCurrentUser();
        }, [loadCurrentUser])
    );

    const handleEditProfile = () => {
        router.push(Routes.PROFILE_EDIT);
    };

    const handleSignOut = async () => {
        const signOutUseCase = ServiceLocator.getSignOutUseCase();
        await signOutUseCase.execute();
        router.replace(Routes.AUTH_WELCOME);
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    if (!user) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.centerContainer}>
                    <Text style={[Typography.body, { color: Colors.textSecondary }]}>
                        Falha ao carregar o perfil
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeContainer} edges={['top']}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.photoSection}>
                    <View style={styles.profileImageContainer}>
                        {user.picture ? (
                            <Image
                                source={{ uri: user.picture }}
                                style={styles.profileImage}
                            />
                        ) : (
                            <View style={styles.profileImagePlaceholder}>
                                <Ionicons name="person" size={60} color={Colors.primary} />
                            </View>
                        )}
                    </View>
                </View>

                <View style={styles.nameSection}>
                    <Text style={[Typography.title, styles.userName]}>
                        {user.name || 'Usuário'}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.editButton}
                    onPress={handleEditProfile}
                >
                    <Ionicons name="pencil" size={24} color={Colors.background} />
                    <Text style={[Typography.button, styles.editButtonText]}>
                        Editar perfil
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.signOutButton}
                    onPress={handleSignOut}
                >
                    <Ionicons name="exit-outline" size={24} color={Colors.background} />
                    <Text style={[Typography.button, styles.signOutButtonText]}>
                        Sair
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        color: Colors.text,
        fontSize: 28,
        fontWeight: '700',
    },
    headerSpacer: {
        width: 44,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingVertical: 32,
    },
    photoSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    profileImageContainer: {
        position: 'relative',
    },
    profileImage: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 4,
        borderColor: Colors.primary,
    },
    profileImagePlaceholder: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 4,
        borderColor: Colors.primary,
        backgroundColor: '#F0F9FC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cameraButton: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: Colors.background,
    },
    nameSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    userName: {
        color: Colors.text,
        fontSize: 32,
        fontWeight: '700',
        textAlign: 'center',
    },
    editButton: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 18,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 16,
    },
    editButtonText: {
        color: Colors.background,
        fontSize: 18,
        fontWeight: '600',
    },
    signOutButton: {
        backgroundColor: '#1E293B',
        borderRadius: 28,
        paddingVertical: 18,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 48,
    },
    signOutButtonText: {
        color: Colors.background,
        fontSize: 18,
        fontWeight: '600',
    },
    versionContainer: {
        alignItems: 'center',
        paddingBottom: 32,
    },
    versionText: {
        color: Colors.textSecondary,
        fontSize: 14,
    },
});
