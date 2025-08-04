import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { TouchableOpacity as GHTouchableOpacity } from 'react-native-gesture-handler';

import { useSelectedLanguage } from '@/lib';
import type { Language } from '@/lib/i18n/resources';

import { Text } from './text';

type LanguageType = {
  code: Language;
  flag: string;
  name: string;
};

const languages: LanguageType[] = [
  { code: 'fr', flag: '🇫🇷', name: 'Français' },
  { code: 'en', flag: '🇬🇧', name: 'English' },
  { code: 'ar', flag: '🇸🇦', name: 'العربية' },
  { code: 'tn', flag: '🇹🇳', name: 'Darija Tounsia' },
];

type LanguageSelectorProps = {
  className?: string;
};

export function LanguageSelector({ className = '' }: LanguageSelectorProps) {
  const { language, setLanguage } = useSelectedLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const getCurrentLanguage = () =>
    languages.find((lang) => lang.code === language) || languages[0];

  const changeLanguage = (selectedLanguage: Language) => {
    setLanguage(selectedLanguage);
    setIsOpen(false);
  };

  const currentLang = getCurrentLanguage();

  return (
    <View className={`relative ${className}`}>
      <GHTouchableOpacity
        onPress={() => setIsOpen(!isOpen)}
        className="h-14 flex-row items-center rounded-lg bg-yellow-400 pl-6 pr-8"
      >
        <View className="flex-row items-center rounded-lg bg-gray-200 px-5 py-3">
          <Text className="text-2xl">{currentLang.flag}</Text>
          <Text className="ml-2 text-lg text-black">▼</Text>
        </View>
      </GHTouchableOpacity>

      {isOpen && (
        <View className="absolute right-0 top-16 z-50 w-[250px] overflow-hidden rounded-lg border border-gray-200 bg-gray-200 shadow-lg">
          {languages.map((languageOption, index) => (
            <GHTouchableOpacity
              key={languageOption.code}
              onPress={() => changeLanguage(languageOption.code)}
              className={`flex-row items-center justify-end py-3 pl-4 pr-0 ${
                currentLang.code === languageOption.code
                  ? 'bg-yellow-100'
                  : 'bg-white'
              } ${index === 0 ? 'rounded-t-lg' : ''} ${
                index === languages.length - 1 ? 'rounded-b-lg' : ''
              }`}
            >
              <View className="flex-row items-center">
                <Text
                  className={`mr-2 text-base leading-none ${
                    currentLang.code === languageOption.code
                      ? 'font-bold text-yellow-600'
                      : 'text-gray-700'
                  }`}
                >
                  {languageOption.name}
                </Text>
                <Text className="mr-2 text-lg leading-none">
                  {languageOption.flag}
                </Text>
                <View className="absolute right-0">
                  <Text className="text-lg leading-none text-yellow-600">
                    {currentLang.code === languageOption.code ? '●' : '○'}
                  </Text>
                </View>
              </View>
            </GHTouchableOpacity>
          ))}
        </View>
      )}

      {isOpen && (
        <TouchableOpacity
          className="absolute -inset-96 z-40"
          onPress={() => setIsOpen(false)}
          activeOpacity={0}
        />
      )}
    </View>
  );
}
