import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { translate, type TxKeyPath } from '@/lib';

interface LocationSearchProps {
  address: string;
  searchResults: any[];
  showResults: boolean;
  onSearchInput: (text: string) => void;
  onSelectResult: (result: any) => void;
  onClear: () => void;
}

export const LocationSearch = ({
  address,
  searchResults,
  showResults,
  onSearchInput,
  onSelectResult,
  onClear,
}: LocationSearchProps) => (
  <View testID="location-search-container">
    <View
      className="flex-row items-center rounded-xl border border-gray-300 bg-gray-50 p-4"
      style={{ minHeight: 56 }}
    >
      <Ionicons name="search-outline" size={18} color="#666" />
      <TextInput
        value={address}
        onChangeText={onSearchInput}
        onFocus={() => address.length >= 2 && onSearchInput(address)}
        placeholder={translate('commun.searchLocation' as TxKeyPath)}
        placeholderTextColor="#999"
        className="ml-3 flex-1 text-base text-gray-900"
        testID="location-search-input"
      />
      {address.length > 0 && (
        <TouchableOpacity onPress={onClear}>
          <Ionicons name="close" size={18} color="#666" />
        </TouchableOpacity>
      )}
    </View>

    {showResults && searchResults.length > 0 && (
      <View
        className="mt-2 max-h-40 rounded-xl border border-gray-200 bg-white shadow-lg"
        testID="location-search-results"
      >
        <ScrollView
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
          style={{ maxHeight: 160 }}
        >
          {searchResults.map((item, index) => {
            let displayFullName =
              typeof item.fullName === 'string'
                ? item.fullName
                : JSON.stringify(item.fullName);

            displayFullName = displayFullName
              .replace(/, \[object Object\]/g, '')
              .trim();
            displayFullName = displayFullName
              .replace(/\[object Object\]/g, '')
              .trim();

            return (
              <TouchableOpacity
                key={`${item.type}-${item.id}`}
                onPress={() => onSelectResult(item)}
                className={`px-4 py-3 ${index < searchResults.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <Text className="text-base font-semibold text-gray-900">
                  {item.name}
                </Text>
                <Text className="text-sm text-gray-600">{displayFullName}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    )}
  </View>
);
