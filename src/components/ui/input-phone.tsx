import React from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';

type PhoneNumberInputProps = {
  value: string;
  onChange: (text: string) => void;
  label?: string;
};

const PhoneNumberInput = ({
  value,
  onChange,
  label = 'Numéro de téléphone',
}: PhoneNumberInputProps) => {
  return (
    <View className="mb-4 w-full">
      {label && (
        <Text className="mb-1 text-[12px] font-semibold text-[#111]">
          {label}
        </Text>
      )}

      <View className="flex-row gap-2">
        {/* Increased the width of the flag area */}
        <TouchableOpacity
          activeOpacity={0.8}
          className="h-[55px] flex-row items-center rounded-[16px] bg-[#F3F4F6] px-3"
        >
          <Image
            source={{ uri: 'https://flagcdn.com/w40/tn.png' }}
            className="h-5 w-6 rounded-md"
            resizeMode="contain"
          />
          {/* Wrap the "▼" symbol in a Text component */}
          <Text className="ml-1 text-[16px] text-[#374151]">▼</Text>
        </TouchableOpacity>

        {/* Reduced the width of the input */}
        <View className="h-[55px] flex-1 flex-row items-center rounded-[16px] bg-[#F3F4F6] px-2">
          <Text className="mr-2 text-[16px] font-semibold text-[#1F2937]">
            +216
          </Text>

          <TextInput
            className="h-[55px] flex-1 py-0 text-[16px] text-[#1F2937]"
            placeholder="Numéro de téléphone"
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            value={value}
            onChangeText={onChange}
          />
        </View>
      </View>
    </View>
  );
};

export default PhoneNumberInput;