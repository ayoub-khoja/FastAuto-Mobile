import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

interface ProfessionalLayoutProps {
  title?: string;
  onBackPress?: () => void;
  children?: React.ReactNode;
}

const ProfessionalLayout = ({
  title = 'Compte professionnel',
  onBackPress,
  children,
}: ProfessionalLayoutProps) => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="bg-primary pb-3">
        <View className="min-h-[50px] flex-row items-center px-4">
          <TouchableOpacity className="mr-4" onPress={onBackPress}>
            <Text className="text-xl text-white">←</Text>
          </TouchableOpacity>

          <Text className="flex-1 text-lg font-bold text-white">{title}</Text>

          <View className="w-6" />
        </View>
      </View>

      <View className="flex-1 px-4 pt-4">{children}</View>
    </SafeAreaView>
  );
};

export default ProfessionalLayout;
