import { Colors, Typography } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, {
    DateTimePickerAndroid,
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useState } from 'react';
import {
    Alert,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface AddMedicineFormProps {
    isVisible: boolean;
    onClose: () => void;
    onSave: (name: string, times: Date[]) => void;
    isLoading?: boolean;
}

export default function AddMedicineForm({
    isVisible,
    onClose,
    onSave,
    isLoading = false,
}: AddMedicineFormProps) {
    const [name, setName] = useState('');
    const [times, setTimes] = useState<Date[]>([]);
    const [activePickerIndex, setActivePickerIndex] = useState<number | null>(null);

    const getMinutes = (time: Date) => time.getHours() * 60 + time.getMinutes();

    const sortTimes = (timeList: Date[]) => {
        return [...timeList].sort((firstTime, secondTime) => {
            return getMinutes(firstTime) - getMinutes(secondTime);
        });
    };

    const addTime = () => {
        const newTime = new Date();
        newTime.setHours(8, 0, 0, 0);
        setTimes((previousTimes) => {
            const nextTimes = sortTimes([...previousTimes, newTime]);
            setActivePickerIndex(nextTimes.indexOf(newTime));
            return nextTimes;
        });
    };

    const removeTime = (index: number) => {
        setTimes((previousTimes) => previousTimes.filter((_, i) => i !== index));
        if (activePickerIndex === index) {
            setActivePickerIndex(null);
        }
        if (activePickerIndex !== null && activePickerIndex > index) {
            setActivePickerIndex(activePickerIndex - 1);
        }
    };

    const updateTime = (index: number, selectedTime: Date) => {
        const updatedTimes = [...times];
        const currentTime = updatedTimes[index];
        if (!currentTime) {
            return;
        }
        const normalizedTime = new Date(currentTime);
        normalizedTime.setHours(
            selectedTime.getHours(),
            selectedTime.getMinutes(),
            0,
            0
        );
        updatedTimes[index] = normalizedTime;
        setTimes(sortTimes(updatedTimes));
        setActivePickerIndex(null);
    };

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert('Erro', 'Por favor, insira o nome do medicamento.');
            return;
        }

        if (times.length === 0) {
            Alert.alert('Erro', 'Por favor, adicione pelo menos um horário.');
            return;
        }

        onSave(name, sortTimes(times));
        setName('');
        setTimes([]);
        setActivePickerIndex(null);
    };

    const handleClose = () => {
        setName('');
        setTimes([]);
        setActivePickerIndex(null);
        onClose();
    };

    const formatTime = (time: Date) => {
        return time.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });
    };

    return (
        <Modal
            visible={isVisible}
            animationType="slide"
            transparent={false}
            onRequestClose={handleClose}
        >
            <ScrollView style={styles.container} contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleClose} style={styles.backButton}>
                        <Text style={styles.backIcon}>‹</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>Novo Medicamento</Text>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Nome do Medicamento</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Aspirina"
                        placeholderTextColor={Colors.textSecondary}
                        value={name}
                        onChangeText={setName}
                        editable={!isLoading}
                    />
                </View>

                <View style={styles.section}>
                    <View style={styles.scheduleHeader}>
                        <View>
                            <Text style={styles.label}>Horário Diário</Text>
                            <Text style={styles.sublabel}>Quando você toma isso?</Text>
                        </View>
                        <View style={styles.timesCount}>
                            <Text style={styles.timesCountText}>{times.length} Vezes</Text>
                        </View>
                    </View>

                    {times.map((time, index) => (
                        <View key={index} style={styles.timeItem}>
                            <TimePickerRow
                                time={time}
                                formattedTime={formatTime(time)}
                                isPickerVisible={
                                    activePickerIndex === index
                                }
                                onTimeChange={(selectedTime) =>
                                    updateTime(index, selectedTime)
                                }
                                onOpenPicker={() => setActivePickerIndex(index)}
                                onRemove={() => removeTime(index)}
                            />
                        </View>
                    ))}

                    <TouchableOpacity
                        style={styles.addTimeButton}
                        onPress={addTime}
                        disabled={isLoading}
                    >
                        <Text style={styles.addTimeIcon}>+</Text>
                        <Text style={styles.addTimeText}>Adicionar Outro Horário</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.tipSection}>
                    <Text style={styles.tipIcon}>💡</Text>
                    <Text style={styles.tipText}>
                        Dica: Tomar o medicamento no mesmo horário todos os dias funciona melhor.
                    </Text>
                </View>

                <TouchableOpacity
                    style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
                    onPress={handleSave}
                    disabled={isLoading}
                >
                    <Text style={styles.saveButtonText}>✓ SALVAR MEDICAMENTO</Text>
                </TouchableOpacity>
            </ScrollView>
        </Modal>
    );
}

interface TimePickerRowProps {
    time: Date;
    formattedTime: string;
    isPickerVisible: boolean;
    onTimeChange: (selectedTime: Date) => void;
    onOpenPicker: () => void;
    onRemove: () => void;
}

function TimePickerRow({
    time,
    formattedTime,
    isPickerVisible,
    onTimeChange,
    onOpenPicker,
    onRemove,
}: TimePickerRowProps) {
    const period = getPeriodStyle(time);

    const handleTimeChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
        if (event.type !== 'set' || !selectedDate) {
            return;
        }

        onTimeChange(selectedDate);
    };

    const handleOpenPicker = () => {
        if (Platform.OS === 'android') {
            DateTimePickerAndroid.open({
                value: time,
                mode: 'time',
                is24Hour: true,
                display: 'spinner',
                onChange: handleTimeChange,
            });
            return;
        }

        onOpenPicker();
    };

    return (
        <View>
            <View
                style={[
                    styles.timePickerContainer,
                    { borderLeftColor: period.accentColor },
                ]}
            >
                <View
                    style={[
                        styles.timeIconContainer,
                        { backgroundColor: period.iconBackgroundColor },
                    ]}
                >
                    <Ionicons
                        name={period.iconName}
                        size={24}
                        color={period.accentColor}
                    />
                </View>
                <TouchableOpacity
                    style={styles.timeDisplayButton}
                    onPress={handleOpenPicker}
                    activeOpacity={0.7}
                >
                    <Text style={styles.timeDisplayText}>{formattedTime}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onRemove} style={styles.removeButton}>
                    <Text style={styles.removeButtonIcon}>⊖</Text>
                </TouchableOpacity>
            </View>

            {isPickerVisible && (
                <DateTimePicker
                    value={time}
                    mode="time"
                    is24Hour
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={handleTimeChange}
                    style={styles.timePicker}
                />
            )}
        </View>
    );
}

function getPeriodStyle(time: Date) {
    const hour = time.getHours();

    if (hour >= 5 && hour < 12) {
        return {
            iconName: 'sunny-outline' as const,
            accentColor: '#1EA7E1',
            iconBackgroundColor: '#E8F7FD',
        };
    }

    if (hour >= 12 && hour < 18) {
        return {
            iconName: 'partly-sunny-outline' as const,
            accentColor: '#F3923A',
            iconBackgroundColor: '#FFF3E8',
        };
    }

    return {
        iconName: 'moon-outline' as const,
        accentColor: '#6F7CB2',
        iconBackgroundColor: '#EEF1FF',
    };
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        ...Typography.heading,
        color: Colors.primary,
    },
    title: {
        ...Typography.heading,
        color: Colors.text,
    },
    section: {
        marginBottom: 32,
    },
    label: {
        ...Typography.bodySemibold,
        color: Colors.text,
        marginBottom: 8,
    },
    sublabel: {
        ...Typography.small,
        color: Colors.textSecondary,
        marginBottom: 12,
    },
    input: {
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: Colors.border,
        ...Typography.body,
        color: Colors.text,
    },
    scheduleHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    timesCount: {
        backgroundColor: '#E0F7FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    timesCountText: {
        ...Typography.caption,
        color: Colors.primary,
        fontWeight: 'bold',
    },
    timeItem: {
        marginBottom: 12,
    },
    timePickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 28,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: Colors.border,
        borderLeftWidth: 8,
    },
    timeIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    timePicker: {
        flex: 1,
        marginTop: 8,
    },
    timeDisplayButton: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 4,
        justifyContent: 'center',
    },
    timeDisplayText: {
        ...Typography.heading,
        color: '#0F172A',
        textAlign: 'left',
        fontSize: 52,
        lineHeight: 56,
    },
    removeButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#FEEDEE',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    removeButtonIcon: {
        fontSize: 22,
        color: Colors.error,
    },
    addTimeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: Colors.primary,
        paddingVertical: 16,
        marginTop: 12,
    },
    addTimeIcon: {
        fontSize: 24,
        color: Colors.primary,
        marginRight: 8,
    },
    addTimeText: {
        ...Typography.button,
        color: Colors.primary,
    },
    tipSection: {
        flexDirection: 'row',
        backgroundColor: '#FFF5E6',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
    },
    tipIcon: {
        fontSize: 24,
        marginRight: 12,
    },
    tipText: {
        flex: 1,
        ...Typography.body,
        color: '#8B4513',
    },
    saveButton: {
        backgroundColor: Colors.primary,
        borderRadius: 28,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButtonDisabled: {
        backgroundColor: Colors.disabled,
    },
    saveButtonText: {
        ...Typography.button,
        color: '#fff',
        fontSize: 14,
    },
});
