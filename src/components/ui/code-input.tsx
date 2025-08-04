import React, { type RefObject } from 'react';
import {
  type NativeSyntheticEvent,
  TextInput,
  type TextInputKeyPressEventData,
  View,
} from 'react-native';

interface CodeInputProps {
  code: string[];
  inputRefs: RefObject<(TextInput | null)[]>;
  handleChange: (value: string, index: number) => void;
  length?: number;
  testID?: string;
  className?: string;
  inputClassName?: string;
  keyboardType?: 'number-pad' | 'numeric' | 'default';
  autoFocus?: boolean;
}

export const CodeInput: React.FC<CodeInputProps> = ({
  code,
  inputRefs,
  handleChange,
  length = 4,
  testID = 'code-input',
  className = 'mb-10 flex-row justify-center',
  inputClassName,
  keyboardType = 'number-pad',
  autoFocus = false,
}) => {
  const generateInputClass = (index: number, isFilled: boolean) => {
    const baseClass =
      'mx-2 w-12 h-12 rounded-full text-center text-xl font-semibold';
    const filledClass = isFilled
      ? 'bg-gray-200 text-black'
      : 'bg-gray-200 text-gray';
    return `${baseClass} ${filledClass} ${inputClassName || ''}`;
  };

  return (
    <View className={className} testID={testID}>
      {Array.from({ length }, (_, index) => {
        const isFilled = !!code[index];
        const inputClass = generateInputClass(index, isFilled);

        return (
          <TextInput
            key={index}
            ref={(ref) => {
              if (inputRefs.current) {
                inputRefs.current[index] = ref;
              }
            }}
            className={inputClass}
            maxLength={1}
            keyboardType={keyboardType}
            value={code[index]}
            testID={`${testID}-field-${index}`}
            accessibilityLabel={`Code verification field ${index + 1}`}
            autoFocus={autoFocus && index === 0}
            onChangeText={(text) => {
              handleChange(text, index);

              if (text && inputRefs.current && index < length - 1) {
                inputRefs.current[index + 1]?.focus();
              }
            }}
            onKeyPress={(
              e: NativeSyntheticEvent<TextInputKeyPressEventData>
            ) => {
              if (
                e.nativeEvent.key === 'Backspace' &&
                !code[index] &&
                inputRefs.current &&
                index > 0
              ) {
                inputRefs.current[index - 1]?.focus();
              }
            }}
          />
        );
      })}
    </View>
  );
};

CodeInput.displayName = 'CodeInput';
