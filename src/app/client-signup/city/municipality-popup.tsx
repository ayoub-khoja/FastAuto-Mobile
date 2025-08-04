import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import {
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { translate } from '@/lib';
import { type Municipality } from '@/types/location';

const getMunicipalityName = (municipality: Municipality) => {
  if (typeof municipality.name === 'string') {
    return municipality.name;
  }
  if (typeof municipality.name === 'object' && municipality.name !== null) {
    const nameObj = municipality.name as any;
    return (
      nameObj.fr || nameObj.en || nameObj.ar || Object.values(nameObj)[0] || ''
    );
  }
  return '';
};

interface Props {
  visible: boolean;
  municipalities: Municipality[];
  slideAnim: Animated.Value;
  selectedId: number | null;
  onClose: () => void;
  onSelect: (id: number) => void;
}

export const MunicipalityPopup = ({
  visible,
  municipalities,
  slideAnim,
  selectedId,
  onClose,
  onSelect,
}: Props) => {
  const [search, setSearch] = useState('');

  if (!visible) return null;

  const filteredMunicipalities = municipalities.filter((m) => {
    const name = getMunicipalityName(m);
    return name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <View testID="municipality-popup-container" style={StyleSheet.absoluteFill}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
        <BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
      </Pressable>
      <Animated.View
        style={{
          backgroundColor: 'white',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: '70%',
          paddingHorizontal: 16,
          paddingTop: 20,
          paddingBottom: 30,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <View className="mb-6 flex-row items-center">
          <TouchableOpacity onPress={onClose} className="absolute left-4">
            <Ionicons name="arrow-back" size={24} color="black" />
          </TouchableOpacity>
          <Text className="ml-16 text-center text-2xl font-bold text-black">
            {translate('login.municipality.title')}
          </Text>
        </View>

        <TextInput
          placeholder={translate('clientSignup.search')}
          value={search}
          onChangeText={setSearch}
          style={{
            borderWidth: 1,
            borderColor: '#E5E7EB',
            borderRadius: 10,
            paddingVertical: 8,
            paddingHorizontal: 12,
            marginBottom: 12,
          }}
        />

        <FlatList
          data={filteredMunicipalities}
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1 }}
          renderItem={({ item }) => {
            const isSelected = selectedId === item.id;
            return (
              <TouchableOpacity
                className={`w-full py-4 ${
                  isSelected ? 'bg-yellow-400' : 'bg-white'
                }`}
                onPress={() => onSelect(item.id)}
                style={{
                  borderBottomWidth: 1,
                  borderColor: '#E5E7EB',
                }}
              >
                <Text
                  className={`text-center text-lg font-semibold ${
                    isSelected ? 'text-white' : 'text-gray-700'
                  }`}
                >
                  {getMunicipalityName(item)}
                </Text>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={true}
        />
      </Animated.View>
    </View>
  );
};
