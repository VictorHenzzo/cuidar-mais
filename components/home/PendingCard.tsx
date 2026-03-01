import { Colors, Typography } from '@/constants/theme';
import { Dose } from '@domain/entities/DailyDoseScheduleEntity';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PendingCardProps {
    medicineName: string;
    dose: Dose;
    enabled?: boolean;
    onTakeNow?: () => void;
}

export default function PendingCard({
    medicineName,
    dose,
    enabled = true,
    onTakeNow,
}: PendingCardProps) {
    const timeStr = dose.scheduledTime.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    const isOverdue = dose.scheduledTime.getTime() < Date.now();

    return (
        <View style={[styles.container, !enabled && styles.containerDisabled]}>
            <View style={styles.mainContent}>
                <View style={[styles.iconContainer, !enabled && styles.iconContainerDisabled]}>
                    <Ionicons name="flask" size={32} color={enabled ? Colors.primary : Colors.textSecondary} />
                </View>
                <View style={styles.info}>
                    <Text style={styles.medicineName}>{medicineName}</Text>
                </View>
                <View style={styles.timeSection}>
                    <Text style={[styles.time, enabled && styles.timeEnabled]}>{timeStr}</Text>
                    {enabled && (
                        <View style={[styles.badge, isOverdue && styles.badgeOverdue]}>
                            <Text style={styles.badgeText}>
                                {isOverdue ? 'ATRASADO' : 'AGORA'}
                            </Text>
                        </View>
                    )}
                    {!enabled && (
                        <View style={styles.badgeDisabled}>
                            <Text style={styles.badgeTextDisabled}>PRÓXIMO</Text>
                        </View>
                    )}
                </View>
            </View>

            {enabled ? (
                <TouchableOpacity
                    style={styles.button}
                    onPress={onTakeNow}
                    activeOpacity={0.7}
                >
                    <Ionicons name="checkmark-circle" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Tomar Agora</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                    style={styles.buttonDisabled}
                    disabled
                    activeOpacity={0.5}
                >
                    <Ionicons name="lock-closed" size={20} color={Colors.disabled} />
                    <Text style={styles.buttonDisabledText}>Próximo em breve</Text>
                </TouchableOpacity>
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
    containerDisabled: {
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
    },
    mainContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 14,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#E8F7FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        flexShrink: 0,
    },
    iconContainerDisabled: {
        backgroundColor: '#F1F5F9',
    },
    info: {
        flex: 1,
    },
    medicineName: {
        ...Typography.bodySemibold,
        color: Colors.text,
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 4,
    },
    dosageInfo: {
        ...Typography.small,
        color: Colors.textSecondary,
        fontSize: 13,
    },
    timeSection: {
        alignItems: 'flex-end',
        marginLeft: 8,
        justifyContent: 'flex-start',
    },
    time: {
        fontSize: 14,
        fontWeight: '400',
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    timeEnabled: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.error,
    },
    badge: {
        backgroundColor: Colors.error,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
    },
    badgeOverdue: {
        backgroundColor: Colors.error,
    },
    badgeText: {
        ...Typography.small,
        color: '#fff',
        fontWeight: '600',
        fontSize: 10,
    },
    badgeDisabled: {
        backgroundColor: '#E2E8F0',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
    },
    badgeTextDisabled: {
        ...Typography.small,
        color: Colors.textSecondary,
        fontWeight: '600',
        fontSize: 10,
    },
    button: {
        backgroundColor: Colors.primary,
        borderRadius: 8,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: {
        ...Typography.button,
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    buttonDisabled: {
        backgroundColor: Colors.disabled,
        borderRadius: 8,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    buttonDisabledText: {
        ...Typography.button,
        color: Colors.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
});
