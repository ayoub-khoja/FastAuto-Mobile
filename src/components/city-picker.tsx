import React from 'react';
import {
  FlatList,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export const CityPicker = ({
  visible,
  onClose,
  data,
  onSelect,
  onSearch,
  searchValue,
}: {
  visible: boolean;
  onClose: () => void;
  data: { id: number; city: string; country: string }[];
  onSelect: (city: string, country: string) => void;
  onSearch: (text: string) => void;
  searchValue: string;
}) => (
  <Modal
    animationType="slide"
    transparent
    visible={visible}
    onRequestClose={onClose}
  >
    <View className="flex-1 justify-end pt-40">
      <View className="rounded-t-3xl bg-white p-4">
        <TextInput
          placeholder="Rechercher une ville..."
          value={searchValue}
          onChangeText={onSearch}
          className="mb-4 rounded-xl border border-gray-300 p-3 text-black"
        />
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onSelect(item.city, item.country)}
              className="border-b border-gray-200 p-3"
            >
              <Text className="text-gray-700">
                {item.city}, {item.country}
              </Text>
            </TouchableOpacity>
          )}
        />
        <TouchableOpacity
          onPress={onClose}
          className="flex-3 mt-2 items-center justify-center rounded-lg bg-yellow py-3"
        >
          <Text className="text-base font-semibold text-white">Fermer</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);
