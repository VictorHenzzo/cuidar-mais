import { Colors, Typography } from '@/constants/theme';
import { StyleSheet, Text, View } from 'react-native';

export default function SignupScreen() {
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: Colors.background,
            justifyContent: 'center',
            alignItems: 'center',
        },
        text: {
            ...Typography.body,
            color: Colors.text,
        },
    });

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Tela de Cadastro (em desenvolvimento)</Text>
        </View>
    );
}
