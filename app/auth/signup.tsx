import StepIndicator from '@/components/step-indicator';
import { Routes } from '@/constants/routes';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignUpScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const handleEmailChange = (text: string) => {
        setEmail(text);
        if (text && !validateEmail(text)) {
            setEmailError('Email inválido');
        } else {
            setEmailError('');
        }
    };

    const isFormValid = (): boolean => {
        return (
            email.trim() !== '' &&
            validateEmail(email) &&
            password.length >= 8
        );
    };

    const handleNext = async () => {
        if (!isFormValid()) return;

        setIsLoading(true);

        try {
            const signUpUseCase = ServiceLocator.getSignUpUseCase();
            await signUpUseCase.execute(email, password);
            router.push({
                pathname: Routes.AUTH_PROFILE_SETUP,
                params: { email, password }
            });
        } catch (error: any) {
            Alert.alert(
                'Erro',
                error.message || 'Falha ao criar conta. Por favor, tente novamente.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignIn = () => {
        router.push(Routes.AUTH_LOGIN);
    };

    return (
        <KeyboardAvoidingView
            behavior='height'
            style={styles.container}
        >
            <StepIndicator currentStep={1} totalSteps={2} />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={[Typography.title, styles.title]}>Criar Conta</Text>
                <Text style={[Typography.body, styles.subtitle]}>
                    Vamos configurar seus dados de login para manter seus dados de saúde seguros.
                </Text>
                <View style={styles.inputSection}>
                    <View style={styles.labelContainer}>
                        <MaterialIcons name="email" size={24} color={Colors.primary} />
                        <Text style={[Typography.subheading, styles.label]}>Endereço de Email</Text>
                    </View>
                    <TextInput
                        style={[
                            Typography.body,
                            styles.input,
                            emailError ? styles.inputError : {}
                        ]}
                        placeholder="ex. nome@exemplo.com"
                        placeholderTextColor={Colors.textSecondary}
                        value={email}
                        onChangeText={handleEmailChange}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                    {emailError ? (
                        <Text style={[Typography.small, styles.errorText]}>{emailError}</Text>
                    ) : null}
                </View>
                <View style={styles.inputSection}>
                    <View style={styles.labelContainer}>
                        <MaterialIcons name="lock" size={24} color={Colors.primary} />
                        <Text style={[Typography.subheading, styles.label]}>Criar Senha</Text>
                    </View>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={[Typography.body, styles.passwordInput]}
                            placeholder="Escolha uma senha"
                            placeholderTextColor={Colors.textSecondary}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                        >
                            <MaterialIcons
                                name={showPassword ? 'visibility' : 'visibility-off'}
                                size={24}
                                color={Colors.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                    <Text style={[Typography.small, styles.hint]}>
                        Use pelo menos 8 caracteres para manter sua conta segura.
                    </Text>
                </View>
                <TouchableOpacity
                    style={[
                        styles.nextButton,
                        (!isFormValid() || isLoading) && styles.nextButtonDisabled
                    ]}
                    onPress={handleNext}
                    disabled={!isFormValid() || isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color={Colors.background} />
                    ) : (
                        <>
                            <Text style={[Typography.button, styles.nextButtonText]}>Próximo</Text>
                            <MaterialIcons name="arrow-forward" size={24} color={Colors.background} />
                        </>
                    )}
                </TouchableOpacity>
                <View style={styles.signInContainer}>
                    <Text style={[Typography.body, styles.signInText]}>
                        Já tem uma conta?{' '}
                    </Text>
                    <TouchableOpacity onPress={handleSignIn}>
                        <Text style={[Typography.bodySemibold, styles.signInLink]}>Entrar</Text>
                    </TouchableOpacity>
                </View>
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
    inputSection: {
        marginBottom: 32,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    label: {
        color: Colors.text,
    },
    input: {
        backgroundColor: Colors.background,
        borderWidth: 2,
        borderColor: Colors.border,
        borderRadius: 28,
        paddingHorizontal: 24,
        paddingVertical: 16,
        color: Colors.text,
    },
    inputError: {
        borderColor: Colors.error,
    },
    errorText: {
        color: Colors.error,
        marginTop: 8,
        marginLeft: 24,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderWidth: 2,
        borderColor: Colors.border,
        borderRadius: 28,
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    passwordInput: {
        flex: 1,
        color: Colors.text,
    },
    eyeIcon: {
        padding: 4,
    },
    hint: {
        color: Colors.textSecondary,
        marginTop: 8,
        marginLeft: 24,
    },
    nextButton: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 24,
    },
    nextButtonDisabled: {
        backgroundColor: Colors.disabled,
    },
    nextButtonText: {
        color: Colors.background,
    },
    signInContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    signInText: {
        color: Colors.text,
    },
    signInLink: {
        color: Colors.primary,
    },
});
