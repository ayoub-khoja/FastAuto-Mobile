/* eslint-disable max-lines-per-function */
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Keyboard, type TextInput } from 'react-native';

import { getUserData, type User } from '@/api/gets/get-client';
import { updateClientProfile } from '@/api/puts/put-client-account';

export function useClientSettings() {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [isUpdatingImage, setIsUpdatingImage] = useState(false);

  const firstNameRef = useRef<TextInput>(null);
  const keyboardY = useRef(new Animated.Value(0)).current;

  const fetchUserData = async () => {
    try {
      const data = await getUserData();
      setUserData(data);
      setFirstName(data.firstName || '');
      setLastName(data.lastName || '');
    } catch (error) {
      console.error(
        'Erreur lors de la récupération des données utilisateur:',
        error
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardVisible(true);
      Animated.timing(keyboardY, {
        toValue: e.endCoordinates.height,
        duration: 200,
        useNativeDriver: false,
      }).start();
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
      Animated.timing(keyboardY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [keyboardY]);

  useEffect(() => {
    if (isEditingName) {
      setTimeout(() => {
        firstNameRef.current?.focus();
      }, 100);
    }
  }, [isEditingName]);

  const handleEditImage = async () => {
    try {
      setIsUpdatingImage(true);

      // Request permissions
      const permissionResult =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert(
          'Permission refusée',
          "Vous devez autoriser l'accès à la galerie pour changer votre photo."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images, // Keep MediaTypeOptions for compatibility
        quality: 0.8, // Reduce quality to avoid file size issues
        allowsEditing: true,
        aspect: [1, 1],
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedAsset = result.assets[0];

        // Check file size (optional - adjust limit as needed)
        if (
          selectedAsset.fileSize &&
          selectedAsset.fileSize > 5 * 1024 * 1024
        ) {
          // 5MB limit
          Alert.alert(
            'Fichier trop volumineux',
            'Veuillez sélectionner une image de moins de 5MB.'
          );
          return;
        }

        console.log('Selected image URI:', selectedAsset.uri);

        await updateClientProfile({ imageUri: selectedAsset.uri });
        await fetchUserData(); // Refresh user data to get updated image

        Alert.alert('Succès', 'Votre photo de profil a été mise à jour.');
      }
    } catch (error) {
      console.error("Erreur lors de la modification de l'image:", error);

      let errorMessage =
        "Une erreur s'est produite lors de la mise à jour de votre photo.";

      if (error instanceof Error) {
        if (error.message.includes('too large')) {
          errorMessage =
            'Le fichier est trop volumineux. Veuillez sélectionner une image plus petite.';
        } else if (error.message.includes('Authentication')) {
          errorMessage = 'Session expirée. Veuillez vous reconnecter.';
        } else if (error.message.includes('Invalid data')) {
          errorMessage =
            "Format d'image non valide. Veuillez sélectionner une image JPG ou PNG.";
        }
      }

      Alert.alert('Erreur', errorMessage);
    } finally {
      setIsUpdatingImage(false);
    }
  };

  const handleSaveName = async () => {
    try {
      if (!firstName.trim() || !lastName.trim()) {
        Alert.alert('Erreur', 'Le prénom et le nom ne peuvent pas être vides.');
        return;
      }

      await updateClientProfile({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });

      await fetchUserData();
      setIsEditingName(false);
      Keyboard.dismiss();

      Alert.alert('Succès', 'Votre nom a été mis à jour.');
    } catch (error) {
      console.error('Erreur lors de la mise à jour du nom:', error);
      Alert.alert(
        'Erreur',
        'Impossible de mettre à jour votre nom. Veuillez réessayer.'
      );
    }
  };

  const handleCancelEdit = () => {
    // Reset to original values
    setFirstName(userData?.firstName || '');
    setLastName(userData?.lastName || '');
    setIsEditingName(false);
    Keyboard.dismiss();
  };

  const handleViewImage = () => {
    setImageModalVisible(true);
  };

  return {
    userData,
    loading,
    refreshing,
    fetchUserData,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    firstNameRef,
    isEditingName,
    setIsEditingName,
    handleSaveName,
    handleCancelEdit,
    handleViewImage,
    handleEditImage,
    isKeyboardVisible,
    keyboardY,
    imageModalVisible,
    setImageModalVisible,
    isUpdatingImage, // New state to show loading during image update
  };
}
