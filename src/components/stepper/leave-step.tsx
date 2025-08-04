import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

import { translate } from '@/lib';

const QuitterLabel = () => {
  const router = useRouter();

  const handlePress = () => {
    router.replace('/home-client');
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="flex-row items-center rounded-xl bg-gray-500 px-4 py-1 "
    >
      <Text className="mr-1 text-sm text-white">
        {translate('commun.quit')}
      </Text>
      {/* <Icon  name="times" size={10} color="#fff" /> */}
    </TouchableOpacity>
  );
};

export default QuitterLabel;
