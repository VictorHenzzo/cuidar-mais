import { Routes } from '@/constants/routes';
import { Colors, Typography } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
    const router = useRouter();

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: Colors.background,
            paddingHorizontal: 24,
            paddingTop: 60,
        },
        scrollContent: {
            flexGrow: 1,
            justifyContent: 'space-between',
            paddingBottom: 40,
        },
        header: {
            alignItems: 'center',
            marginBottom: 40,
        },
        iconContainer: {
            width: 120,
            height: 120,
            borderRadius: 30,
            backgroundColor: '#E0F7FF',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 24,
        },
        icon: {
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: Colors.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            ...Typography.title,
            color: Colors.primary,
            marginBottom: 24,
            textAlign: 'center',
        },
        content: {
            marginBottom: 40,
        },
        subtitle: {
            ...Typography.heading,
            marginBottom: 16,
            textAlign: 'center',
            color: Colors.text,
        },
        subtitleHighlight: {
            color: Colors.primary,
        },
        description: {
            ...Typography.body,
            color: Colors.textSecondary,
            textAlign: 'center',
            marginTop: 16,
        },
        footer: {
            gap: 12,
        },
        primaryButton: {
            backgroundColor: Colors.primary,
            paddingVertical: 16,
            borderRadius: 50,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: 12,
        },
        primaryButtonText: {
            ...Typography.button,
            color: 'white',
        },
        secondaryButton: {
            backgroundColor: 'transparent',
            borderWidth: 2,
            borderColor: Colors.primary,
            paddingVertical: 14,
            borderRadius: 50,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: 12,
        },
        secondaryButtonText: {
            ...Typography.button,
            color: Colors.primary,
        },
        version: {
            ...Typography.small,
            textAlign: 'center',
            color: '#94A3B8',
            marginTop: 12,
        },
    });

    return (
        <ScrollView
            contentContainerStyle={styles.scrollContent}
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <View style={styles.icon}>
                        <MaterialIcons name="favorite" size={40} color="white" />
                    </View>
                </View>
                <Text style={styles.title}>CuidarMais</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.subtitle}>
                    Cuide de sua saúde de forma{' '}
                    <Text style={styles.subtitleHighlight}>simples</Text>
                </Text>
                <Text style={styles.description}>
                    Lembretes fáceis de medicamentos e suporte para você e sua família.
                </Text>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.push(Routes.AUTH_LOGIN)}
                >
                    <MaterialIcons name="login" size={20} color="white" />
                    <Text style={styles.primaryButtonText}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => router.push(Routes.AUTH_SIGNUP)}
                >
                    <MaterialIcons name="person-add" size={20} color={Colors.primary} />
                    <Text style={styles.secondaryButtonText}>Criar Conta</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}
