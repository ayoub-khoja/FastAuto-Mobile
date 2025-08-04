/* eslint-disable max-lines-per-function */
import i18n from 'i18next';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import CountryPicker, {
  type Country,
  type CountryCode,
} from 'react-native-country-picker-modal';

import { isRTL } from '@/lib/i18n';

type PhoneNumberInputProps = {
  value: string;
  onChange: (text: string) => void;
  error?: boolean;
  testID?: string;
};

const PhoneNumberInput = ({
  value,
  onChange,
  error,
  testID,
}: PhoneNumberInputProps) => {
  const [countryCode, setCountryCode] = useState<CountryCode>('TN');
  const [country, setCountry] = useState<Country | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const isInternalUpdate = useRef(false);

  // Synchroniser seulement quand la valeur change depuis l'extérieur
  useEffect(() => {
    if (isInternalUpdate.current) {
      isInternalUpdate.current = false;
      return;
    }

    const prefix = `+${country?.callingCode?.[0] || '216'}`;
    let filteredValue = value || '';

    // Supprimer le préfixe si la valeur externe le contient
    if (filteredValue.startsWith(prefix)) {
      filteredValue = filteredValue.substring(prefix.length);
    }

    setLocalValue(filteredValue);
  }, [value, country?.callingCode]);

  const onSelect = useCallback((selectedCountry: Country) => {
    setCountryCode(selectedCountry.cca2);
    setCountry(selectedCountry);
    setShowPicker(false);
  }, []);

  const handleTextChange = useCallback(
    (text: string) => {
      // Éviter les appels inutiles si la valeur n'a pas changé
      if (text === localValue) {
        return;
      }

      // Filtrer le préfixe du pays si l'utilisateur l'a saisi
      const prefix = `+${country?.callingCode?.[0] || '216'}`;
      let cleanedText = (text || '').replace(/\s+/g, '');

      // Supprimer le préfixe si l'utilisateur l'a saisi
      if (cleanedText.startsWith(prefix)) {
        cleanedText = cleanedText.substring(prefix.length);
      }

      // Supprimer le + si l'utilisateur l'a saisi seul
      if (cleanedText.startsWith('+')) {
        cleanedText = cleanedText.substring(1);
      }

      setLocalValue(cleanedText);

      // Marquer que c'est une mise à jour interne pour éviter la boucle
      isInternalUpdate.current = true;

      // Appeler onChange avec le numéro complet incluant le préfixe
      const fullNumber = prefix + cleanedText;
      onChange(fullNumber);
    },
    [country?.callingCode, onChange, localValue]
  );

  return (
    <View className="w-full" style={{ direction: 'ltr' }} testID={testID}>
      <Text
        className="mb-3 text-base font-bold text-black"
        style={{ textAlign: isRTL ? 'right' : 'left' }}
        testID={testID ? `${testID}-label` : undefined}
      >
        {i18n.t('professionnalCreateAccount.stepOneForm.phoneNumber')}
      </Text>
      <View
        className="flex-row items-center gap-2"
        style={{ direction: 'ltr' }}
      >
        <TouchableOpacity
          style={{ height: 64, minHeight: 64 }}
          onPress={() => setShowPicker(true)}
          className={`flex-row items-center rounded-2xl border border-gray-300 px-4 ${error ? 'border-2 border-red-500 bg-red-50' : 'bg-gray-100'}`}
          testID={testID ? `${testID}-country-picker` : undefined}
        >
          <CountryPicker
            withFlag
            withEmoji
            withCallingCode
            withFilter
            countryCode={countryCode}
            visible={showPicker}
            onClose={() => setShowPicker(false)}
            onSelect={onSelect}
          />
          <Text className="ml-2 text-base font-semibold text-gray-800">▼</Text>
        </TouchableOpacity>

        <View
          style={{ height: 64, minHeight: 64 }}
          className={`flex-1 flex-row items-center rounded-2xl border border-gray-300 px-4 ${error ? 'border-2 border-red-500 bg-red-50' : 'bg-gray-100'}`}
        >
          <Text className="mr-2 text-base font-semibold text-gray-800">
            +{country?.callingCode?.[0] || '216'}
          </Text>
          <TextInput
            className="flex-1 text-base text-gray-900"
            placeholder={i18n.t(
              'professionnalCreateAccount.stepOneForm.placeholder.phoneNumber'
            )}
            placeholderTextColor="#9CA3AF"
            keyboardType="phone-pad"
            value={localValue}
            onChangeText={handleTextChange}
            textAlign="left"
            style={{ textAlign: 'left' }}
            testID={testID ? `${testID}-input` : undefined}
          />
        </View>
      </View>
    </View>
  );
};

export default PhoneNumberInput;
