import { Colors, Typography } from '@/constants/theme';
import { Dose } from '@domain/entities/DailyDoseScheduleEntity';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PendingCardProps {
    medicineName: string;
    dose: Dose;
    indication?: string;
    onTakeNow?: () => void;
}

export default function PendingCard({
    medicineName,
    dose,
    indication,
    onTakeNow,
}: PendingCardProps) {
    const timeStr = dose.scheduledTime.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const isOverdue = dose.scheduledTime.getTime() < Date.now();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.medicineName}>{medicineName}</Text>
                    {indication && (
                        <Text style={styles.indication}>{indication}</Text>
                    )}
                </View>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                        {isOverdue ? 'ATRASADO' : 'AGORA'}
                    </Text>
                </View>
            </View>

            <View style={styles.timeContainer}>
                <Text style={styles.time}>{timeStr}</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={onTakeNow}
                activeOpacity={0.7}
            >
                <Text style={styles.buttonIcon}>✓</Text>
                <Text style={styles.buttonText}>Tomar Agora</Text>
            </TouchableOpacity>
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
    badge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    badgeText: {
        ...Typography.small,
        color: '#fff',
        fontWeight: '600',
    },
    timeContainer: {
        marginBottom: 12,
    },
    time: {
        ...Typography.bodySemibold,
        color: Colors.primary,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: 8,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonIcon: {
        color: '#fff',
        fontSize: 18,
        marginRight: 6,
    },
    buttonText: {
        ...Typography.button,
        color: '#fff',
    },
});
