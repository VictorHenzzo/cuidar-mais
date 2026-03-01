import { Colors, Typography } from '@/constants/theme';
import { Dose } from '@domain/entities/DailyDoseScheduleEntity';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

interface TakenCardProps {
    medicineName: string;
    dose: Dose;
}

export default function TakenCard({
    medicineName,
    dose,
}: TakenCardProps) {
    const takenAtStr = dose.takenAt
        ? dose.takenAt.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        })
        : null;


    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="checkmark" size={24} color="#10B981" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.medicineName}>{medicineName}</Text>
                    {takenAtStr && (
                        <Text style={styles.takenAtText}>Remédio tomado as {takenAtStr}</Text>
                    )}
                </View>
                <View style={styles.checkmarkIcon}>
                    <Ionicons name="checkmark-circle" size={28} color="#10B981" />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    medicineName: {
        ...Typography.bodySemibold,
        color: Colors.text,
        fontWeight: '700',
        marginBottom: 4,
    },
    takenAtText: {
        ...Typography.small,
        color: Colors.textSecondary,
    },
    checkmarkIcon: {
        marginLeft: 12,
    },
});
