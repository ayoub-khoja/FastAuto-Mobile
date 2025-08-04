import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Définition du type des props
interface WaveformProgressBarProps {
  isPlaying: boolean;
  progress: number;  // Accepter la propriété 'progress'
}

const WaveformProgressBar: React.FC<WaveformProgressBarProps> = ({ isPlaying, progress }) => {
  return (
    <View style={styles.container}>
      {/* Affiche la barre de progression */}
      <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
      <Text>{isPlaying ? 'Playing...' : 'Paused'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 5,
    backgroundColor: '#e0e0e0',
    borderRadius: 2.5,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#76c7c0',
    borderRadius: 2.5,
  },
});

export default WaveformProgressBar;
