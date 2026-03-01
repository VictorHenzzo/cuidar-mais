import * as ImagePicker from 'expo-image-picker';

export class ImagePickerService {

    static async pickImageAsBase64(): Promise<string | null> {
        try {
            const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permissionResult.granted) {
                throw new Error('Permissão necessária para acessar a galeria de fotos.');
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
                base64: true,
            });

            if (result.canceled) {
                return null;
            }

            const base64 = result.assets[0].base64;

            if (!base64) {
                throw new Error('Error while converting image to base64');
            }

            return `data:image/jpeg;base64,${base64}`;
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(`Error while picking image: ${error.message}`);
            }
            throw new Error('Unknown error while processing image');
        }
    }
}
