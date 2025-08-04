import { BlurView } from 'expo-blur';
import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

export const SuccessDialog = ({
  visible,
  title,
  message,
  onClose,
}: {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onClose}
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
        <TouchableOpacity
          onPress={onClose}
          className="rounded-xl bg-yellow py-3"
        >
          <Text className="text-center font-semibold text-black">OK</Text>
        </TouchableOpacity>
      </View>
    </BlurView>
  </Modal>
);
