import { Colors, Typography } from '@/constants/theme';
import { BlurView } from 'expo-blur';
import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarBackground: () => (
                    <BlurView intensity={90} style={StyleSheet.absoluteFill} />
                ),
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textSecondary,
                tabBarLabelStyle: styles.tabLabel,
                tabBarIconStyle: styles.tabIcon,
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Hoje',
                    tabBarIcon: ({ color, focused }) => (
                        <TabBarIcon
                            name="calendar"
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="medicines"
                options={{
                    title: 'Medicamentos',
                    tabBarIcon: ({ color, focused }) => (
                        <TabBarIcon
                            name="cabinet"
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Perfil',
                    tabBarIcon: ({ color, focused }) => (
                        <TabBarIcon
                            name="profile"
                            color={color}
                            focused={focused}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

interface TabBarIconProps {
    name: string;
    color: string;
    focused: boolean;
}

function TabBarIcon({ name, color, focused }: TabBarIconProps) {
    const icons: { [key: string]: { filled: string; outline: string } } = {
        calendar: { filled: '📅', outline: '📆' },
        cabinet: { filled: '💊', outline: '💊' },
        profile: { filled: '👤', outline: '👤' },
    };

    const icon = icons[name];
    return <Text style={{ fontSize: 24, color }}>{focused ? icon.filled : icon.outline}</Text>;
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
        elevation: 0,
        paddingBottom: 8,
        paddingTop: 8,
        height: 80,
    },
    tabLabel: {
        ...Typography.button,
        fontSize: 12,
        marginTop: 4,
    },
    tabIcon: {
        marginBottom: 4,
    },
});
