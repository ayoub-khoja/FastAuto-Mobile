import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';

import SwitchOffIcon from './ui/icons/switch-off-icon';
import SwitchOnIcon from './ui/icons/switch-on-icon';

type SubserviceSelection = {
  sub_service: number;
  atelier: boolean;
  domicile: boolean;
};

type Props = {
  visible: boolean;
  service: { subServices: { id: number; name: string }[] };
  onClose: () => void;
  onConfirm: (updated: SubserviceSelection[]) => void;
  selectedSubservices: SubserviceSelection[];
  setSelectedSubservices: (subs: SubserviceSelection[]) => void;
};

const SousServiceModalHeader = ({ onClose }: { onClose: () => void }) => (
  <View className="mb-4 flex-row items-center justify-between">
    <Text className="text-lg font-bold text-black">
      Précisez vos sous-services
    </Text>
    <TouchableOpacity onPress={onClose}>
      <Ionicons name="close" size={24} color="black" />
    </TouchableOpacity>
  </View>
);

const SubServiceItem = ({
  item,
  selected,
  toggleSubService,
  toggleAtelier,
  toggleDomicile,
}: {
  item: { id: number; name: string };
  selected: SubserviceSelection | undefined;
  toggleSubService: (id: number) => void;
  toggleAtelier: (id: number) => void;
  toggleDomicile: (id: number) => void;
}) => {
  const isSelected = !!selected;

  return (
    <View
      className={`mb-3 rounded-xl border bg-white px-4 py-3 ${
        isSelected ? 'border-yellow' : 'border-gray-200'
      }`}
    >
      <TouchableOpacity
        onPress={() => toggleSubService(item.id)}
        className="flex-row items-center justify-between"
      >
        <Text className="shrink text-base font-semibold text-black">
          {item.name}
        </Text>
        <Ionicons
          name={isSelected ? 'checkbox-outline' : 'square-outline'}
          size={24}
          color={isSelected ? '#facc15' : 'gray'}
        />
      </TouchableOpacity>

      {isSelected && selected && (
        <>
          <View className="my-3 border-b border-dashed border-gray-200" />
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-base text-black">À l'atelier</Text>
            <TouchableOpacity onPress={() => toggleAtelier(item.id)}>
              {selected.atelier ? <SwitchOnIcon /> : <SwitchOffIcon />}
            </TouchableOpacity>
          </View>
          <View className="flex-row items-center justify-between">
            <Text className="text-base text-black">À domicile</Text>
            <TouchableOpacity onPress={() => toggleDomicile(item.id)}>
              {selected.domicile ? <SwitchOnIcon /> : <SwitchOffIcon />}
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const SousServiceModalFooter = ({
  onConfirm,}: {
  onConfirm: () => void;
  onClose: () => void;
  selectedSubservices: SubserviceSelection[];
}) => (
  <TouchableOpacity onPress={onConfirm} className="rounded-2xl bg-yellow py-4">
    <Text className="text-center text-base font-bold text-white">
      Confirmer
    </Text>
  </TouchableOpacity>
);

const SousServiceModal: React.FC<Props> = ({
  visible,
  service,
  onClose,
  onConfirm,
  selectedSubservices,
  setSelectedSubservices,
}) => {
  const subServices = service?.subServices ?? [];

  const toggleSubService = (id: number) => {
    const exists = selectedSubservices.find((sub) => sub.sub_service === id);
    if (exists) {
      setSelectedSubservices(
        selectedSubservices.filter((sub) => sub.sub_service !== id)
      );
    } else {
      setSelectedSubservices([
        ...selectedSubservices,
        { sub_service: id, atelier: true, domicile: false },
      ]);
    }
  };

  const toggleAtelier = (id: number) => {
    setSelectedSubservices(
      selectedSubservices.map((sub) =>
        sub.sub_service === id
          ? { ...sub, atelier: true, domicile: false }
          : sub
      )
    );
  };

  const toggleDomicile = (id: number) => {
    setSelectedSubservices(
      selectedSubservices.map((sub) =>
        sub.sub_service === id
          ? { ...sub, atelier: false, domicile: true }
          : sub
      )
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/40">
        <View className="max-h-[80%] rounded-t-3xl bg-white px-5 pb-6 pt-5">
          <SousServiceModalHeader onClose={onClose} />
          <FlatList
            data={subServices}
            keyExtractor={(item) => item.id.toString()}
            className="mb-4"
            renderItem={({ item }) => (
              <SubServiceItem
                item={item}
                selected={selectedSubservices.find(
                  (sub) => sub.sub_service === item.id
                )}
                toggleSubService={toggleSubService}
                toggleAtelier={toggleAtelier}
                toggleDomicile={toggleDomicile}
              />
            )}
          />
          <SousServiceModalFooter
            onConfirm={() => {
              onConfirm(selectedSubservices);
              onClose();
            }}
            onClose={onClose}
            selectedSubservices={selectedSubservices}
          />
        </View>
      </View>
    </Modal>
  );
};

export default SousServiceModal;
