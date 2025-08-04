import { Check } from 'lucide-react-native';
import * as React from 'react';

import { Text, View } from '@/components/ui';

export type PasswordRulesStatus = {
  length: boolean;
  letterAndNumber: boolean;
  specialChar: boolean;
};

const rules = [
  {
    label: '8 caractères',
    key: 'length',
  },
  {
    label: '1 lettre et 1 chiffre',
    key: 'letterAndNumber',
  },
  {
    label: '1 caractère spécial (# ? ! $ & @)',
    key: 'specialChar',
  },
];

export function PasswordRules({ status }: { status: PasswordRulesStatus }) {
  return (
    <View>
      {rules.map((rule, idx) => {
        const ok = status[rule.key as keyof PasswordRulesStatus];
        return (
          <View key={idx} className="mb-2 flex-row items-center">
            <Check
              size={22}
              color={ok ? '#22c55e' : '#ef4444'}
              strokeWidth={2}
            />
            <Text
              className={`ml-2 text-sm ${ok ? 'text-green-500' : 'text-red-500'}`}
            >
              {rule.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
