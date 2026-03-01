import ProfileForm from '@/components/profile-form';
import StepIndicator from '@/components/step-indicator';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import * as FileSystem from 'expo-file-system';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function ProfileSetupScreen() {
    const [name, setName] = useState('');
    const [profileImage, setProfileImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const isFormValid = (): boolean => {
        return name.trim() !== '';
    };

    const convertImageToBase64 = async (uri: string): Promise<string> => {
        try {
            const base64 = await FileSystem.readAsStringAsync(uri, {
                encoding: 'base64',
            });
            return base64;
        } catch (error) {
            throw new Error('Falha ao processar imagem');
        }
    };

    const handleCompleteSetup = async () => {
        if (!isFormValid()) return;

        setIsLoading(true);

        try {
            const updateProfileUseCase = ServiceLocator.getUpdateProfileUseCase();
            const profileImageBase64 = profileImage ? await convertImageToBase64(profileImage) : undefined;
            await updateProfileUseCase.execute(name, profileImageBase64);

            Alert.alert(
                'Sucesso!',
                'Sua conta foi criada com sucesso.',
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            // router.replace('/home');
                            console.log('Account created successfully');
                        },
                    },
                ]
            );
        } catch (error: any) {
            Alert.alert(
                'Erro',
                error.message || 'Falha ao atualizar perfil. Por favor, tente novamente.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior='height'
            style={styles.container}
        >
            <StepIndicator currentStep={2} totalSteps={2} />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={[Typography.title, styles.title]}>Configuração do Perfil</Text>
                <Text style={[Typography.body, styles.subtitle]}>
                    Só mais alguns detalhes para nos ajudar a conhecê-lo melhor.
                </Text>
                <ProfileForm
                    name={name}
                    profileImage={profileImage}
                    onNameChange={setName}
                    onImageChange={setProfileImage}
                />
                <TouchableOpacity
                    style={[
                        styles.completeButton,
                        (!isFormValid() || isLoading) && styles.completeButtonDisabled
                    ]}
                    onPress={handleCompleteSetup}
                    disabled={!isFormValid() || isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color={Colors.background} />
                    ) : (
                        <Text style={[Typography.button, styles.completeButtonText]}>
                            Completar Configuração
                        </Text>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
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
    completeButton: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },
    completeButtonDisabled: {
        backgroundColor: Colors.disabled,
    },
    completeButtonText: {
        color: Colors.background,
    },
});
