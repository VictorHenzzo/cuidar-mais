import EmptyState from '@/components/home/EmptyState';
import Header from '@/components/home/Header';
import PendingCard from '@/components/home/PendingCard';
import TakenCard from '@/components/home/TakenCard';
import { Colors, Typography } from '@/constants/theme';
import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { DailyDoseScheduleEntity, Dose, DoseStatus } from '@domain/entities/DailyDoseScheduleEntity';
import { UserEntity } from '@domain/entities/UserEntity';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    SectionList,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

enum ScheduleSectionType {
    PENDING = 'pending',
    TAKEN = 'taken',
}

interface ScheduleItem {
    id: string;
    medicineName: string;
    dose: Dose;
    enabled: boolean;
}

interface ScheduleSection {
    type: ScheduleSectionType;
    title: string;
    data: ScheduleItem[];
    count: number;
}

export default function HomeScreen() {
    const [user, setUser] = useState<UserEntity | null>(null);
    const [schedule, setSchedule] = useState<DailyDoseScheduleEntity | null>(null);
    const [medicines, setMedicines] = useState<MedicineEntity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCurrentUser = async () => {
            try {
                const getCurrentUserUseCase = ServiceLocator.getGetCurrentUserUseCase();
                const currentUser = await getCurrentUserUseCase.execute();
                setUser(currentUser);
            } catch (error) {
                console.error('Failed to load current user:', error);
            }
        };

        loadCurrentUser();
    }, []);

    useEffect(() => {
        const watchUseCase = ServiceLocator.getWatchTodayScheduleUseCase();

        const unsubscribe = watchUseCase.execute(
            (updatedSchedule) => {
                setSchedule(updatedSchedule);
                setLoading(false);
            },
            (error) => {
                setLoading(false);
                showWatchScheduleErrorMessage(error.message);
            }
        );

        return () => {
            unsubscribe();
        };
    }, []);

    useEffect(() => {
        const watchUseCase = ServiceLocator.getWatchActiveMedicinesUseCase();
        const unsubscribe = watchUseCase.execute(
            (activeMedicines) => {
                setMedicines(activeMedicines);
            },
            (error) => {
                console.error('Failed to watch medicines:', error);
            }
        );

        return () => {
            unsubscribe();
        };
    }, []);

    const showWatchScheduleErrorMessage = (message: string) => {
        Alert.alert(
            'Erro',
            message,
            [{ text: 'OK', onPress: () => { } }]
        );
    };

    const elegibleToTakeMedicine = (scheduledTime: Date): boolean => {
        const now = new Date();
        const tenMinutesFromNow = new Date(now.getTime() + 10 * 60 * 1000);
        return scheduledTime.getTime() <= tenMinutesFromNow.getTime();
    };

    const handleTakeNow = async (dose: Dose) => {
        if (!schedule) {
            Alert.alert('Erro', 'Falha ao carregar o agendamento.');
            return;
        }

        try {
            const useCase = ServiceLocator.getMarkDoseAsTakenUseCase();
            await useCase.execute(schedule.id, dose.medicineId, dose.id);
        } catch (error) {
            Alert.alert(
                'Erro',
                'Falha ao salvar que o médicamento foi ingerido.'
            );
            console.error('Error marking dose as taken:', error);
        }
    };

    const buildSections = (): ScheduleSection[] => {
        if (!schedule || schedule.medicineDoses.length === 0) {
            return [];
        }

        const medicineMap = new Map(medicines.map((med) => [med.id, med]));

        const pending: ScheduleItem[] = [];
        const taken: ScheduleItem[] = [];

        schedule.medicineDoses.forEach((medicineWithDoses) => {
            const medicine = medicineMap.get(medicineWithDoses.medicineId);
            if (!medicine) {
                return;
            }

            medicineWithDoses.doses.forEach((dose) => {
                const item: ScheduleItem = {
                    id: dose.id,
                    medicineName: medicine.name,
                    dose,
                    enabled: false,
                };

                if (dose.doseStatus === DoseStatus.TAKEN) {
                    taken.push(item);
                } else {
                    item.enabled = elegibleToTakeMedicine(dose.scheduledTime);
                    pending.push(item);
                }
            });
        });


        pending.sort((a, b) => a.dose.scheduledTime.getTime() - b.dose.scheduledTime.getTime());


        taken.sort((a, b) => {
            const timeA = a.dose.takenAt?.getTime() ?? 0;
            const timeB = b.dose.takenAt?.getTime() ?? 0;
            return timeB - timeA;
        });

        const sections: ScheduleSection[] = [];

        if (pending.length > 0) {
            sections.push({
                type: ScheduleSectionType.PENDING,
                title: 'Pendentes',
                data: pending,
                count: pending.length,
            });
        }

        if (taken.length > 0) {
            sections.push({
                type: ScheduleSectionType.TAKEN,
                title: 'Tomados Hoje',
                data: taken,
                count: taken.length,
            });
        }

        return sections;
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    if (!schedule || schedule.medicineDoses.length === 0) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.content}>
                    <Header user={user} />
                    <EmptyState />
                </View>
            </SafeAreaView>
        );
    }

    const sections = buildSections();

    return (
        <SafeAreaView style={styles.safeContainer} edges={['top']}>
            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                renderItem={({ item, section }) => (
                    section.type === ScheduleSectionType.PENDING ? (
                        <PendingCard
                            medicineName={item.medicineName}
                            dose={item.dose}
                            enabled={item.enabled}
                            onTakeNow={() => handleTakeNow(item.dose)}
                        />
                    ) : (
                        <TakenCard
                            medicineName={item.medicineName}
                            dose={item.dose}
                        />
                    )
                )}
                renderSectionHeader={({ section }) => (
                    <View style={styles.sectionHeaderContainer}>
                        <View style={styles.sectionHeaderLeft}>
                            <Ionicons
                                name={section.type === ScheduleSectionType.PENDING ? 'time-outline' : 'checkmark-circle-outline'}
                                size={24}
                                color={section.type === ScheduleSectionType.PENDING ? Colors.primary : '#10B981'}
                                style={styles.sectionIcon}
                            />
                            <Text style={styles.sectionHeader}>{section.title}</Text>
                        </View>
                        {section.type === ScheduleSectionType.PENDING && (
                            <View style={styles.sectionCount}>
                                <Text style={styles.sectionCountText}>{section.count} pendentes</Text>
                            </View>
                        )}
                    </View>
                )}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={
                    <Header user={user} />
                }
                scrollEnabled
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeContainer: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    sectionHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 12,
    },
    sectionHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sectionIcon: {
        marginRight: 8,
    },
    sectionHeader: {
        ...Typography.heading,
        color: Colors.text,
        fontSize: 25,
    },
    sectionCount: {
        backgroundColor: '#E0F7FF',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    sectionCountText: {
        ...Typography.caption,
        color: Colors.primary,
        fontWeight: 'bold',
    },
});
