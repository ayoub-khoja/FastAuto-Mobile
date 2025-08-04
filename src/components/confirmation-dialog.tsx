import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Dialog from 'react-native-dialog';

interface ConfirmationDialogProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ visible, onCancel, onConfirm }) => {
  return (
    <Dialog.Container visible={visible} contentStyle={{ backgroundColor: 'white', borderRadius: 20 }}>
      <Dialog.Description
        style={{
          color: '#2c3e50',
          fontSize: 18,
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: 20,
        }}
      >
        Êtes-vous sûr de vouloir supprimer cette demande ?
      </Dialog.Description>

      <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', width: '100%' }}>
        <Dialog.Button
          label="Annuler"
          onPress={onCancel}
          style={{
            backgroundColor: '#F2F2F2',
            color: '#344054',
            fontWeight: '600',
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 25,
            width: '100%',
            textAlign: 'center',
          }}
        />
        <Dialog.Button
          label="Supprimer"
          onPress={onConfirm}
          style={{
            backgroundColor: '#FFCC00',
            fontWeight: '600',
            color: 'white',
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 25,
            width: '100%',
            textAlign: 'center',
          }}
        />
      </View>
    </Dialog.Container>
  );
};

export default ConfirmationDialog;
