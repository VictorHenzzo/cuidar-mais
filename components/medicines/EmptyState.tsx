import { Colors, Typography } from '@/constants/theme';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface EmptyStateProps {
    onAddMedicine: () => void;
}

export default function EmptyState({ onAddMedicine }: EmptyStateProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>💊</Text>
            <Text style={styles.title}>Nenhum Medicamento</Text>
            <Text style={styles.description}>
                Quando você adicionar um medicamento, ele aparecerá aqui.
            </Text>
            <TouchableOpacity style={styles.button} onPress={onAddMedicine}>
                <Text style={styles.buttonText}>Adicionar Medicamento</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    icon: {
        fontSize: 64,
        marginBottom: 16,
    },
    title: {
        ...Typography.heading,
        color: Colors.text,
        marginBottom: 8,
        textAlign: 'center',
    },
    description: {
        ...Typography.body,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 24,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingHorizontal: 24,
        paddingVertical: 14,
    },
    buttonText: {
        ...Typography.button,
        color: '#fff',
    },
});
