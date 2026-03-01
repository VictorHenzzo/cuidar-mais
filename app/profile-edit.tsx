import ProfileForm from '@/components/profile-form';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileEditScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const loadCurrentUser = async () => {
            try {
                const getCurrentUserUseCase = ServiceLocator.getGetCurrentUserUseCase();
                const currentUser = await getCurrentUserUseCase.execute();
                if (currentUser) {
                    setName(currentUser.name || '');
                    if (currentUser.picture) {
                        setProfileImage(currentUser.picture);
                    }
                }
            } catch (error) {
                Alert.alert('Erro', 'Falha ao carregar perfil do usuário.');
            } finally {
                setIsLoading(false);
            }
        };

        loadCurrentUser();
    }, []);

    const isFormValid = (): boolean => {
        return name.trim() !== '';
    };

    const handleSaveProfile = async () => {
        if (!isFormValid()) {
            return;
        }

        setIsSaving(true);

        try {
            const updateProfileUseCase = ServiceLocator.getUpdateProfileUseCase();
            let updatedImage: string | undefined = profileImage ? profileImage : undefined;
            await updateProfileUseCase.execute(name, updatedImage);
            router.back();
        } catch (error: any) {
            Alert.alert(
                'Erro',
                'Erro ao salvar perfil. Por favor, tente novamente'
            );
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeContainer} edges={['top']}>
            <KeyboardAvoidingView behavior='height' style={styles.keyboardAvoid}>
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                    >
                        <Ionicons name="chevron-back" size={28} color={Colors.primary} />
                    </TouchableOpacity>
                    <Text style={[Typography.title, styles.title]}>
                        Editar perfil
                    </Text>
                    <View style={styles.headerSpacer} />
                </View>

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <ProfileForm
                        name={name}
                        profileImage={profileImage}
                        onNameChange={setName}
                        onImageChange={(image) => {
                            setProfileImage(image);
                        }}
                        photoTitle="Alterar Foto do Perfil"
                        photoSubtitle="Clique para escolher uma nova foto"
                    />

                    <TouchableOpacity
                        style={[
                            styles.saveButton,
                            (!isFormValid() || isSaving) && styles.saveButtonDisabled
                        ]}
                        onPress={handleSaveProfile}
                        disabled={!isFormValid() || isSaving}
                    >
                        {isSaving ? (
                            <ActivityIndicator color={Colors.background} />
                        ) : (
                            <Text style={[Typography.button, styles.saveButtonText]}>
                                Salvar Alterações
                            </Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardAvoid: {
        flex: 1,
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
        paddingTop: 16,
        paddingBottom: 40,
    },
    title: {
        color: Colors.text,
        marginBottom: 12,
    },
    subtitle: {
        color: Colors.textSecondary,
        marginBottom: 40,
    },
    saveButton: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },
    saveButtonDisabled: {
        backgroundColor: Colors.disabled,
    },
    saveButtonText: {
        color: Colors.background,
    },
});
