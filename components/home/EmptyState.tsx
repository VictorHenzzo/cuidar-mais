import { Colors, Typography } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface EmptyStateProps {
    onAddMedicine?: () => void;
}

export default function EmptyState({ onAddMedicine }: EmptyStateProps) {
    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}>
                <Text style={styles.icon}>☀️</Text>
            </View>
            <Text style={styles.title}>Você está tudo bem hoje!</Text>
            <Text style={styles.subtitle}>Nenhum medicamento agendado</Text>
            <TouchableOpacity
                style={styles.button}
                onPress={onAddMedicine}
                activeOpacity={0.7}
            >
                <Text style={styles.buttonText}>+ Adicionar Medicamento</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FCD34D',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    icon: {
        fontSize: 48,
    },
    title: {
        ...Typography.heading,
        color: Colors.text,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        ...Typography.body,
        color: Colors.textSecondary,
        marginBottom: 32,
        textAlign: 'center',
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        minWidth: 200,
        alignItems: 'center',
    },
    buttonText: {
        ...Typography.button,
        color: '#fff',
    },
});
