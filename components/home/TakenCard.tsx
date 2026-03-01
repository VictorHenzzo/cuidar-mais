import { Colors, Typography } from '@/constants/theme';
import { Dose } from '@domain/entities/DailyDoseScheduleEntity';
import { StyleSheet, Text, View } from 'react-native';

interface TakenCardProps {
    medicineName: string;
    dose: Dose;
    indication?: string;
}

export default function TakenCard({
    medicineName,
    dose,
    indication,
}: TakenCardProps) {
    const timeStr = dose.scheduledTime.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const takenAtStr = dose.takenAt
        ? dose.takenAt.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
        })
        : timeStr;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.medicineName}>{medicineName}</Text>
                    {indication && (
                        <Text style={styles.indication}>{indication}</Text>
                    )}
                </View>
                <View style={styles.checkmark}>
                    <Text style={styles.checkmarkIcon}>✓</Text>
                </View>
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.label}>Tomado às</Text>
                <Text style={styles.time}>{takenAtStr}</Text>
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    titleContainer: {
        flex: 1,
    },
    medicineName: {
        ...Typography.bodySemibold,
        color: Colors.text,
        marginBottom: 4,
    },
    indication: {
        ...Typography.small,
        color: Colors.textSecondary,
    },
    checkmark: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#10B981',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmarkIcon: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        ...Typography.small,
        color: Colors.textSecondary,
        marginRight: 8,
    },
    time: {
        ...Typography.bodySemibold,
        color: Colors.text,
    },
});
