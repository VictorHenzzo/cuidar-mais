import { Colors, Typography } from '@/constants/theme';
import {
    ActivityIndicator,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface ConfirmDisableModalProps {
    visible: boolean;
    medicineName: string;
    isLoading: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function ConfirmDisableModal({
    visible,
    medicineName,
    isLoading,
    onCancel,
    onConfirm,
}: ConfirmDisableModalProps) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onCancel}
        >
            <View style={styles.overlay}>
                <Pressable style={styles.backdrop} onPress={onCancel} />
                <View style={styles.container}>
                    <Text style={styles.title}>Encerrar Tratamento</Text>
                    <Text style={styles.message}>
                        {`Tem certeza que deseja encerrar o tratamento com ${medicineName}?`}
                    </Text>
                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={onCancel}
                            disabled={isLoading}
                        >
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.confirmButton}
                            onPress={onConfirm}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator size="small" color="#fff" />
                            ) : (
                                <Text style={styles.confirmButtonText}>Sim, Encerrar</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    container: {
        width: '100%',
        backgroundColor: Colors.background,
        borderRadius: 16,
        padding: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    title: {
        ...Typography.subheading,
        color: Colors.text,
        marginBottom: 12,
    },
    message: {
        ...Typography.body,
        color: Colors.textSecondary,
        marginBottom: 20,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 12,
    },
    cancelButton: {
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    cancelButtonText: {
        ...Typography.button,
        color: Colors.text,
    },
    confirmButton: {
        backgroundColor: Colors.error,
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 16,
        minWidth: 130,
        alignItems: 'center',
    },
    confirmButtonText: {
        ...Typography.button,
        color: '#fff',
    },
});
