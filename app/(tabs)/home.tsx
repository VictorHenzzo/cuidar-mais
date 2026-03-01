import EmptyState from '@/components/home/EmptyState';
import Header from '@/components/home/Header';
import PendingCard from '@/components/home/PendingCard';
import TakenCard from '@/components/home/TakenCard';
import { Colors, Typography } from '@/constants/theme';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { DailyDoseScheduleEntity, DoseStatus, MedicineWithDoses } from '@domain/entities/DailyDoseScheduleEntity';
import { UserEntity } from '@domain/entities/UserEntity';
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

interface ScheduleSection {
    title: string;
    data: Array<{
        id: string;
        medicineName: string;
        medicine: MedicineWithDoses;
    }>;
}

export default function HomeScreen() {
    const [user, setUser] = useState<UserEntity | null>(null);
    const [schedule, setSchedule] = useState<DailyDoseScheduleEntity | null>(null);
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

    const showWatchScheduleErrorMessage = (message: string) => {
        Alert.alert(
            'Erro',
            message,
            [{ text: 'OK', onPress: () => { } }]
        );
    };

    const buildSections = (): ScheduleSection[] => {
        if (!schedule || schedule.medicineDoses.length === 0) {
            return [];
        }

        const pending: ScheduleSection['data'] = [];
        const taken: ScheduleSection['data'] = [];

        // TODO: Finish
        schedule.medicineDoses.forEach((medicineWithDoses) => {
            medicineWithDoses.doses.forEach((dose) => {
                const item = {
                    id: dose.id,
                    medicineName: medicineWithDoses.medicineId,
                    medicine: medicineWithDoses,
                };

                if (dose.doseStatus === DoseStatus.TAKEN) {
                    taken.push(item);
                } else {
                    pending.push(item);
                }
            });
        });

        const sections: ScheduleSection[] = [];

        if (pending.length > 0) {
            sections.push({
                title: 'Pendentes',
                data: pending,
            });
        }

        if (taken.length > 0) {
            sections.push({
                title: 'Tomados Hoje',
                data: taken,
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
                    section.title === 'Pendentes' ? (
                        <PendingCard
                            medicineName={item.medicineName}
                            dose={item.medicine.doses[0]}
                        />
                    ) : (
                        <TakenCard
                            medicineName={item.medicineName}
                            dose={item.medicine.doses[0]}
                        />
                    )
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={styles.sectionHeader}>{title}</Text>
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
    sectionHeader: {
        ...Typography.bodySemibold,
        color: Colors.text,
        marginTop: 20,
        marginBottom: 12,
    },
});
