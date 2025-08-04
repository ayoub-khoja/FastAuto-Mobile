import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

import { translate as t } from '@/lib'; // Assure-toi que cette fonction est bien importée

export const ConfirmDelete = ({
  visible,
  onCancel,
  onConfirm,
}: {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    onRequestClose={onCancel}
  >
    <View className="flex-1 items-center justify-center bg-black/40">
      <View className="w-4/5 rounded-2xl bg-white p-6">
        <Text className="mb-4 text-center text-lg font-bold text-gray-800">
          {t('confirmDelete.title')}
        </Text>
        <Text className="mb-6 text-center text-base text-gray-600">
          {t('confirmDelete.message')}
        </Text>
        <View className="flex-row justify-between">
          <TouchableOpacity
            onPress={onCancel}
            className="mr-2 flex-1 items-center rounded-lg bg-gray-200 p-3"
          >
            <Text className="text-sm font-semibold text-gray-800">
              {t('confirmDelete.cancel')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onConfirm}
            className="ml-2 flex-1 items-center rounded-lg bg-yellow-500 p-3"
          >
            <Text className="text-sm font-semibold text-white">
              {t('confirmDelete.confirm')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);
