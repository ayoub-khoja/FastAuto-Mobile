import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export const Loading = () => (
  <View className="flex-1 items-center justify-center">
    <ActivityIndicator size="large" color="#000" />
    <Text className="mt-4 text-gray-500">Chargement...</Text>
  </View>
);
