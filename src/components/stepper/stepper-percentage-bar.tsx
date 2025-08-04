import React from 'react';
import { Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

const ProgressBar = ({
  currentStep,
  totalSteps,
}: {
  currentStep: number;
  totalSteps: number;
}) => {
  const progress = currentStep / totalSteps; // Calcul du progrès

  return (
    <View className="items-center">
      {/* Affichage du texte d'étape */}
      <Text className="mb-2  text-xl font-bold">{`Step ${currentStep} of ${totalSteps}`}</Text>

      {/* Barre de progression */}
      <Progress.Bar
        progress={progress}
        width={200} // Largeur de la barre
        height={8} // Hauteur de la barre
        color="blue" // Couleur de la barre remplie
        unfilledColor="#e0e0e0" // Couleur de la partie vide de la barre
        borderRadius={5} // Coins arrondis
      />
    </View>
  );
};

export default ProgressBar;
