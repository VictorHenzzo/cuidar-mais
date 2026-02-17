import ProfileForm from '@/components/profile-form';
import StepIndicator from '@/components/step-indicator';
import { Colors, Typography } from '@/constants/theme';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function ProfileSetupScreen() {
    const params = useLocalSearchParams();
    const [name, setName] = useState('');
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const isFormValid = (): boolean => {
        return name.trim() !== '';
    };

    const handleCompleteSetup = () => {
        if (isFormValid()) {
            //TODO: Handle this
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
                        !isFormValid() && styles.completeButtonDisabled
                    ]}
                    onPress={handleCompleteSetup}
                    disabled={!isFormValid()}
                >
                    <Text style={[Typography.button, styles.completeButtonText]}>
                        Completar Configuração
                    </Text>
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
