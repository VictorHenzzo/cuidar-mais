import AddMedicineForm from '@/components/medicines/AddMedicineForm';
import ConfirmDisableModal from '@/components/medicines/ConfirmDisableModal';
import EmptyState from '@/components/medicines/EmptyState';
import MedicineCard from '@/components/medicines/MedicineCard';
import { Colors, Typography } from '@/constants/theme';
import { MedicineEntity } from '@/core/domain/entities/MedicineEntity';
import { ServiceLocator } from '@/core/service_locator/ServiceLocator';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MedicinesScreen() {
    const [medicines, setMedicines] = useState<MedicineEntity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDisableModalVisible, setIsDisableModalVisible] = useState(false);
    const [medicineToDisable, setMedicineToDisable] = useState<MedicineEntity | null>(null);
    const [isDisabling, setIsDisabling] = useState(false);

    useEffect(() => {
        loadMedicines();
    }, []);

    const loadMedicines = async () => {
        try {
            setIsLoading(true);
            const useCase = ServiceLocator.getFetchActiveMedicinesUseCase();
            const activeMedicines = await useCase.execute();
            setMedicines(activeMedicines);
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível carregar os medicamentos. Tente novamente.'
            );
            console.error('Error loading medicines:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddMedicine = async (name: string, times: Date[]) => {
        try {
            setIsSubmitting(true);
            const useCase = ServiceLocator.getCreateMedicineUseCase();
            const newMedicine = await useCase.execute(name, times);
            setMedicines([...medicines, newMedicine]);
            setIsAddModalVisible(false);
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível salvar o medicamento. Tente novamente.'
            );
            console.error('Error adding medicine:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDisableMedicine = async (medicineId: string) => {
        const selectedMedicine = medicines.find((medicine) => medicine.id === medicineId);
        if (!selectedMedicine) {
            return;
        }
        setMedicineToDisable(selectedMedicine);
        setIsDisableModalVisible(true);
    };

    const handleCancelDisable = () => {
        setIsDisableModalVisible(false);
        setMedicineToDisable(null);
    };

    const handleConfirmDisable = async () => {
        if (!medicineToDisable) {
            return;
        }

        try {
            setIsDisabling(true);
            const useCase = ServiceLocator.getDisableMedicineUseCase();
            await useCase.execute(medicineToDisable.id);
            setMedicines((previousMedicines) =>
                previousMedicines.filter((medicine) => medicine.id !== medicineToDisable.id)
            );
            setIsDisableModalVisible(false);
            setMedicineToDisable(null);
        } catch (error) {
            Alert.alert(
                'Erro',
                'Não foi possível encerrar o tratamento. Tente novamente.'
            );
            console.error('Error disabling medicine:', error);
        } finally {
            setIsDisabling(false);
        }
    };

    if (isLoading) {
        return (
            <SafeAreaView style={styles.safeContainer} edges={['top']}>
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text style={styles.loadingText}>Carregando medicamentos...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeContainer} edges={['top']}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Tratamentos Ativos</Text>
                        <Text style={styles.subtitle}>{medicines.length} medicamento(s)</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => setIsAddModalVisible(true)}
                    >
                        <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                </View>

                {medicines.length === 0 ? (
                    <EmptyState onAddMedicine={() => setIsAddModalVisible(true)} />
                ) : (
                    <FlatList
                        data={medicines}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.cardContainer}>
                                <MedicineCard
                                    medicine={item}
                                    onDisable={() =>
                                        handleDisableMedicine(item.id)
                                    }
                                />
                            </View>
                        )}
                        scrollEnabled={true}
                        contentContainerStyle={styles.listContent}
                    />
                )}

                <View style={styles.tipSection}>
                    <Text style={styles.tipIcon}>💡</Text>
                    <Text style={styles.tipText}>
                        Mantenha seus medicamentos atualizados para lembretes precisos.
                    </Text>
                </View>

                <AddMedicineForm
                    isVisible={isAddModalVisible}
                    onClose={() => setIsAddModalVisible(false)}
                    onSave={handleAddMedicine}
                    isLoading={isSubmitting}
                />

                <ConfirmDisableModal
                    visible={isDisableModalVisible}
                    medicineName={medicineToDisable?.name ?? ''}
                    isLoading={isDisabling}
                    onCancel={handleCancelDisable}
                    onConfirm={handleConfirmDisable}
                />
            </View>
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
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    loadingText: {
        ...Typography.body,
        color: Colors.textSecondary,
        marginTop: 12,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    title: {
        ...Typography.heading,
        color: Colors.text,
        marginBottom: 4,
    },
    subtitle: {
        ...Typography.caption,
        color: Colors.textSecondary,
    },
    addButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    addButtonText: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
    },
    cardContainer: {
        marginBottom: 12,
    },
    listContent: {
        paddingBottom: 100,
    },
    tipSection: {
        flexDirection: 'row',
        backgroundColor: '#FFF5E6',
        borderRadius: 12,
        padding: 12,
        marginHorizontal: -16,
        marginBottom: 0,
        paddingHorizontal: 16,
    },
    tipIcon: {
        fontSize: 20,
        marginRight: 8,
    },
    tipText: {
        flex: 1,
        ...Typography.caption,
        color: '#8B4513',
    },
});
