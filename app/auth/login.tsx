import { Routes } from '@/constants/routes';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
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

    const getErrorMessage = (error: any): string => {
        const errorCode = error.code || error.message || '';
        console.log('Error code:', errorCode);

        if (errorCode.includes('wrong-password') || errorCode.includes('invalid-credential')) {
            return 'Senha ou email incorretos. Por favor, tente novamente.';
        }

        return 'Falha ao fazer login. Por favor, tente novamente.';
    };

    const handleLogin = async () => {
        if (!isFormValid()) return;

        setIsLoading(true);

        try {
            const signInUseCase = ServiceLocator.getSignInUseCase();
            await signInUseCase.execute(email, password);
            router.replace(Routes.HOME);
        } catch (error: any) {
            const errorMessage = getErrorMessage(error);
            console.error('Login error:', error);
            Alert.alert('Erro ao fazer login', errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior='height'
            style={styles.container}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.iconContainer}>
                    <View style={styles.iconBox}>
                        <MaterialIcons name="medication" size={48} color={Colors.primary} />
                    </View>
                </View>

                <Text style={[Typography.title, styles.title]}>Bem-vindo de Volta</Text>
                <Text style={[Typography.body, styles.subtitle]}>
                    Acesse sua conta para gerenciar seus medicamentos hoje.
                </Text>

                <View style={styles.inputSection}>
                    <View style={styles.labelContainer}>
                        <MaterialIcons name="email" size={24} color={Colors.primary} />
                        <Text style={[Typography.subheading, styles.label]}>Seu Endereço de Email</Text>
                    </View>
                    <TextInput
                        style={[
                            Typography.body,
                            styles.input,
                            emailError ? styles.inputError : {}
                        ]}
                        placeholder="exemplo@email.com"
                        placeholderTextColor={Colors.textSecondary}
                        value={email}
                        onChangeText={handleEmailChange}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        editable={!isLoading}
                    />
                    {emailError ? (
                        <Text style={[Typography.small, styles.errorText]}>{emailError}</Text>
                    ) : null}
                </View>

                <View style={styles.inputSection}>
                    <View style={styles.labelContainer}>
                        <MaterialIcons name="lock" size={24} color={Colors.primary} />
                        <Text style={[Typography.subheading, styles.label]}>Sua Senha</Text>
                    </View>
                    <View style={styles.passwordContainer}>
                        <TextInput
                            style={[Typography.body, styles.passwordInput]}
                            placeholder="Digite sua senha"
                            placeholderTextColor={Colors.textSecondary}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry={!showPassword}
                            autoCapitalize="none"
                            autoCorrect={false}
                            editable={!isLoading}
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                            disabled={isLoading}
                        >
                            <MaterialIcons
                                name={showPassword ? 'visibility' : 'visibility-off'}
                                size={24}
                                color={Colors.textSecondary}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
                <TouchableOpacity
                    style={[
                        styles.loginButton,
                        (!isFormValid() || isLoading) && styles.loginButtonDisabled
                    ]}
                    onPress={handleLogin}
                    disabled={!isFormValid() || isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color={Colors.background} />
                    ) : (
                        <>
                            <Text style={[Typography.button, styles.loginButtonText]}>Entrar</Text>
                            <MaterialIcons name="arrow-forward" size={24} color={Colors.background} />
                        </>
                    )}
                </TouchableOpacity>

                <View style={styles.signUpContainer}>
                    <Text style={[Typography.body, styles.signUpText]}>
                        Novo no aplicativo?{' '}
                    </Text>
                    <TouchableOpacity onPress={() => router.push(Routes.AUTH_SIGNUP)} disabled={isLoading}>
                        <Text style={[Typography.bodySemibold, styles.signUpLink]}>Criar uma Conta</Text>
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
        paddingTop: 40,
        paddingBottom: 40,
        alignItems: 'center',
    },
    iconContainer: {
        marginBottom: 32,
        alignItems: 'center',
    },
    iconBox: {
        width: 120,
        height: 120,
        borderRadius: 40,
        backgroundColor: '#E0F7FA',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: Colors.text,
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        color: Colors.textSecondary,
        marginBottom: 40,
        textAlign: 'center',
    },
    inputSection: {
        width: '100%',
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
    loginButton: {
        width: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 8,
    },
    loginButtonDisabled: {
        backgroundColor: Colors.disabled,
    },
    loginButtonText: {
        color: Colors.background,
    },
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 32,
    },
    signUpText: {
        color: Colors.text,
        textAlign: 'center',
    },
    signUpLink: {
        color: Colors.primary,
    },
});
