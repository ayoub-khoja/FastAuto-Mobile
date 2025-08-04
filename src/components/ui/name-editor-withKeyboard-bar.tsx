import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions
} from 'react-native';

const { height } = Dimensions.get('window');

export default function NameEditorWithKeyboardBar() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const keyboardY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardVisible(true);
      Animated.timing(keyboardY, {
        toValue: e.endCoordinates.height,
        duration: 200,
        useNativeDriver: false
      }).start();
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
      Animated.timing(keyboardY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleCancel = () => {
    Keyboard.dismiss();
  };

  const handleSave = () => {
    Keyboard.dismiss();
    console.log('Saved', { firstName, lastName });
    // Tu peux aussi appeler updateClientProfile ici
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 18, marginBottom: 8 }}>Prénom</Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            padding: 10,
            marginBottom: 16,
          }}
          placeholder="Entrer prénom"
          value={firstName}
          onChangeText={setFirstName}
        />

        <Text style={{ fontSize: 18, marginBottom: 8 }}>Nom</Text>
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            padding: 10,
          }}
          placeholder="Entrer nom"
          value={lastName}
          onChangeText={setLastName}
        />
      </View>

      {isKeyboardVisible && (
        <Animated.View
          style={{
            position: 'absolute',
            bottom: keyboardY,
            left: 0,
            right: 0,
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderColor: '#ddd',
            paddingHorizontal: 20,
            paddingVertical: 12,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity onPress={handleCancel}>
            <Text style={{ color: '#facc15', fontWeight: 'bold', fontSize: 16 }}>Annuler</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSave}>
            <Text style={{ color: '#facc15', fontWeight: 'bold', fontSize: 16 }}>Enregistrer</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </KeyboardAvoidingView>
  );
}
