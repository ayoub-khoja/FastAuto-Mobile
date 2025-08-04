import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

const SimpleScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1C1C1E" />
      
     
      <View style={styles.header} />

     
      <View style={styles.body} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#1C1C1E',
    height: 120,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  body: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default SimpleScreen;
