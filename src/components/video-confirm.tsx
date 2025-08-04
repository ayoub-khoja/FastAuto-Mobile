import { BlurView } from 'expo-blur';
import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

export const ConfirmDialog = ({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onCancel}
  >
    <BlurView
      intensity={40}
      tint="dark"
      className="flex-1 items-center justify-center"
    >
      <View className="w-4/5 rounded-2xl bg-white p-6">
        <Text className="mb-4 text-center text-lg font-bold text-gray-800">
          {title}
        </Text>
        <Text className="mb-6 text-center text-base text-gray-500">
          {message}
        </Text>
        <View className="flex-row">
          <TouchableOpacity
            onPress={onCancel}
            className="mr-2 flex-1 items-center rounded-xl bg-gray-200 py-3"
          >
            <Text className="text-sm font-semibold text-gray-800">Annuler</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onConfirm}
            className="ml-2 flex-1 items-center rounded-xl bg-yellow py-3"
          >
            <Text className="text-sm font-semibold text-black">Supprimer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BlurView>
  </Modal>
);
