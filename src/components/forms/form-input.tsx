import React from 'react';
import { Text, TextInput, View } from 'react-native';

interface FormInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  testID: string;
  hasError?: boolean;
  errorMessage?: string;
}

export const FormInput = ({
  label,
  value,
  onChangeText,
  placeholder,
  testID,
  hasError,
  errorMessage,
}: FormInputProps) => (
  <View className="mb-6 w-full">
    <Text className="mb-3 text-sm font-bold text-black">{label}</Text>
    <View
      className={`h-16 w-full flex-row items-center rounded-2xl px-4 ${hasError ? 'border-2 border-red-500 bg-red-50' : 'bg-gray-100'}`}
    >
      <TextInput
        className="flex-1 text-base text-gray-900"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        testID={testID}
      />
    </View>
    {hasError && errorMessage && (
      <Text className="mt-1 text-sm text-red-500">{errorMessage}</Text>
    )}
  </View>
);
