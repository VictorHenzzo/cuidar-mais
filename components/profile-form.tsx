import { Colors, Typography } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export interface ProfileFormData {
    name: string;
    profileImage: string | null;
}

interface ProfileFormProps {
    name: string;
    profileImage: string | null;
    onNameChange: (name: string) => void;
    onImageChange: (imageUri: string | null) => void;
    namePlaceholder?: string;
    nameLabel?: string;
    nameHint?: string;
    photoTitle?: string;
    photoSubtitle?: string;
}

export default function ProfileForm({
    name,
    profileImage,
    onNameChange,
    onImageChange,
    namePlaceholder = 'ex. Maria Silva',
    nameLabel = 'Seu Nome Completo',
    nameHint = 'Usaremos este nome para nos dirigir a você',
    photoTitle = 'Adicionar Foto do Perfil',
    photoSubtitle = 'Torna seu perfil mais acolhedor',
}: ProfileFormProps) {

    const handlePickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissionResult.granted === false) {
            alert('Permissão necessária para acessar a galeria de fotos!');
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            onImageChange(result.assets[0].uri);
        }
    };

    return (
        <>
            <View style={styles.photoSection}>
                <TouchableOpacity
                    style={styles.photoContainer}
                    onPress={handlePickImage}
                >
                    {profileImage ? (
                        <Image source={{ uri: profileImage }} style={styles.profileImage} />
                    ) : (
                        <View style={styles.photoDashedCircle}>
                            <View style={styles.photoButton}>
                                <MaterialIcons name="add-a-photo" size={32} color={Colors.background} />
                            </View>
                        </View>
                    )}
                </TouchableOpacity>

                <Text style={[Typography.subheading, styles.photoTitle]}>
                    {photoTitle}
                </Text>
                <Text style={[Typography.body, styles.photoSubtitle]}>
                    {photoSubtitle}
                </Text>
            </View>
            <View style={styles.inputSection}>
                <View style={styles.labelContainer}>
                    <MaterialIcons name="person" size={24} color={Colors.primary} />
                    <Text style={[Typography.subheading, styles.label]}>{nameLabel}</Text>
                </View>
                <TextInput
                    style={[Typography.body, styles.input]}
                    placeholder={namePlaceholder}
                    placeholderTextColor={Colors.textSecondary}
                    value={name}
                    onChangeText={onNameChange}
                    autoCapitalize="words"
                    autoCorrect={false}
                />
                <Text style={[Typography.small, styles.hint]}>
                    {nameHint}
                </Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    photoSection: {
        alignItems: 'center',
        marginBottom: 48,
    },
    photoContainer: {
        marginBottom: 20,
    },
    photoDashedCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 3,
        borderColor: Colors.primary,
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    photoButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileImage: {
        width: 160,
        height: 160,
        borderRadius: 80,
    },
    photoTitle: {
        color: Colors.primary,
        marginBottom: 4,
    },
    photoSubtitle: {
        color: Colors.textSecondary,
    },
    inputSection: {
        marginBottom: 32,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 8,
    },
    label: {
        color: Colors.text,
    },
    input: {
        backgroundColor: Colors.background,
        borderWidth: 2,
        borderColor: Colors.border,
        borderRadius: 28,
        paddingHorizontal: 24,
        paddingVertical: 16,
        color: Colors.text,
    },
    hint: {
        color: Colors.textSecondary,
        marginTop: 8,
        marginLeft: 24,
    },
});
