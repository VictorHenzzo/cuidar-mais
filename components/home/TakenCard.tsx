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
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Ionicons name="flask" size={32} color="#10B981" />
                </View>
                <View style={styles.titleContainer}>
                    <Text style={styles.medicineName}>{medicineName}</Text>

                </View>
                <View style={styles.checkmark}>
                    <Ionicons name="checkmark-circle" size={28} color="#10B981" />
                </View>
            </View>

            {takenAtStr && (
                <View style={styles.infoContainer}>
                    <Text style={styles.label}>Tomado às</Text>
                    <Text style={styles.time}>{takenAtStr}</Text>
                </View>
            )}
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
        alignItems: 'center',
        marginBottom: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#E8F5E9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    titleContainer: {
        flex: 1,
    },
    medicineName: {
        ...Typography.bodySemibold,
        color: Colors.text,
        marginBottom: 4,
        fontWeight: '700',
    },
    dosageInfo: {
        ...Typography.small,
        color: Colors.textSecondary,
    },
    checkmark: {
        marginLeft: 'auto',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    label: {
        ...Typography.small,
        color: Colors.textSecondary,
        marginRight: 8,
    },
    time: {
        ...Typography.bodySemibold,
        color: Colors.primary,
        fontWeight: '600',
    },
});
