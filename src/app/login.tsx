import React from 'react';
import { View } from 'react-native';

import { LoginForm } from '@/components/login-form';
import { FocusAwareStatusBar, SafeAreaView } from '@/components/ui';

export default function Login() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <FocusAwareStatusBar />
        <LoginForm />
      </View>
    </SafeAreaView>
  );
}
