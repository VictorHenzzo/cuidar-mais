import { Colors, Typography } from '@/constants/theme';
import { UserEntity } from '@domain/entities/UserEntity';
import { Image, StyleSheet, Text, View } from 'react-native';

interface HeaderProps {
    user: UserEntity | null;
}

export default function Header({ user }: HeaderProps) {
    const now = new Date();
    const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    });
    const formattedDate = dateFormatter.format(now);
    const capitalized = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

    const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : '';

    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Text style={styles.dateText}>{capitalized}</Text>
                <Text style={styles.greeting}>
                    Olá, {user?.name || 'Usuário'}
                </Text>
            </View>
            {user?.picture ? (
                <Image
                    source={{ uri: user.picture }}
                    style={styles.avatar}
                />
            ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                    <Text style={styles.avatarInitial}>{userInitial}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    textContainer: {
        flex: 1,
    },
    dateText: {
        ...Typography.small,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    greeting: {
        ...Typography.heading,
        color: Colors.text,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginLeft: 12,
    },
    avatarPlaceholder: {
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarInitial: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
});
