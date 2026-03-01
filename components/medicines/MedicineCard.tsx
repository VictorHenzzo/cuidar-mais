import { Colors, Typography } from '@/constants/theme';
import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MedicineCardProps {
    medicine: MedicineEntity;
    onDisable: () => void;
}

function getPeriodStyle(hour: number) {
    if (hour >= 5 && hour < 12) {
        return {
            iconName: 'sunny-outline' as const,
            accentColor: '#1EA7E1',
            iconBackgroundColor: '#E8F7FD',
            label: 'Manhã',
        };
    }

    if (hour >= 12 && hour < 18) {
        return {
            iconName: 'partly-sunny-outline' as const,
            accentColor: '#F3923A',
            iconBackgroundColor: '#FFF3E8',
            label: 'Tarde',
        };
    }

    return {
        iconName: 'moon-outline' as const,
        accentColor: '#6F7CB2',
        iconBackgroundColor: '#EEF1FF',
        label: 'Noite',
    };
}

function formatScheduleTime(time: Date): string {
    return `${time.getHours().toString().padStart(2, '0')}:${time
        .getMinutes()
        .toString()
        .padStart(2, '0')}`;
}

export default function MedicineCard({ medicine, onDisable }: MedicineCardProps) {
    const sortedTimes = [...medicine.scheduledTimes].sort(
        (firstTime, secondTime) =>
            firstTime.getHours() * 60 +
            firstTime.getMinutes() -
            (secondTime.getHours() * 60 + secondTime.getMinutes())
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.name}>{medicine.name}</Text>
                </View>
            </View>

            <View style={styles.schedulesContainer}>
                {sortedTimes.map((time, index) => {
                    const period = getPeriodStyle(time.getHours());

                    return (
                        <View key={index} style={styles.scheduleRow}>
                            <View
                                style={[
                                    styles.scheduleIconContainer,
                                    { backgroundColor: period.iconBackgroundColor },
                                ]}
                            >
                                <Ionicons
                                    name={period.iconName}
                                    size={20}
                                    color={period.accentColor}
                                />
                            </View>
                            <Text style={styles.scheduleTime}>
                                {formatScheduleTime(time)} — {period.label}
                            </Text>
                        </View>
                    );
                })}
            </View>

            <View style={styles.scheduleButtonSpacer} />

            <TouchableOpacity
                style={styles.endButton}
                onPress={onDisable}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="ban-outline"
                    size={20}
                    color={Colors.textSecondary}
                    style={styles.endButtonIcon}
                />
                <Text style={styles.endButtonText}>End Treatment</Text>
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
        marginBottom: 16,
    },
    titleContainer: {
        flex: 1,
    },
    name: {
        ...Typography.heading,
        color: '#111827',
        marginBottom: 4,
    },
    schedulesContainer: {
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    scheduleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    scheduleIconContainer: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    scheduleTime: {
        ...Typography.bodySemibold,
        color: '#334155',
    },
    scheduleButtonSpacer: {
        height: 18,
    },
    endButton: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    endButtonIcon: {
        marginRight: 8,
    },
    endButtonText: {
        ...Typography.subheading,
        color: Colors.textSecondary,
    },
});
