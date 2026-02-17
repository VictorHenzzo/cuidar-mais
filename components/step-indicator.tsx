import { Colors, Typography } from '@/constants/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StepIndicatorProps {
    currentStep: number;
    totalSteps: number;
}

export default function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
    return (
        <View style={styles.header}>
            <View style={styles.progressContainer}>
                {Array.from({ length: totalSteps }).map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.progressBar,
                            index < currentStep
                                ? styles.progressBarComplete
                                : styles.progressBarIncomplete,
                        ]}
                    />
                ))}
            </View>
            <Text style={[Typography.caption, styles.stepText]}>
                ETAPA {currentStep} DE {totalSteps}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: Colors.background,
    },
    progressContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    progressBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },
    progressBarComplete: {
        backgroundColor: Colors.primary,
    },
    progressBarIncomplete: {
        backgroundColor: Colors.border,
    },
    stepText: {
        color: Colors.primary,
        letterSpacing: 1,
    },
});
