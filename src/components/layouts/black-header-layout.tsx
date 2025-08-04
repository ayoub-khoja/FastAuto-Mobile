import React from 'react';
import { SafeAreaView, View } from 'react-native';

interface Props {
  children: React.ReactNode;
}

const BlackHeaderLayout = ({ children }: Props) => {
  return (
    <SafeAreaView className="flex-1 bg-primary">
      <View className="mt-[10px] h-[790px] overflow-hidden rounded-t-[25px] bg-white">
        {children}
      </View>
    </SafeAreaView>
  );
};

BlackHeaderLayout.displayName = 'BlackHeaderLayout';

export default BlackHeaderLayout;
