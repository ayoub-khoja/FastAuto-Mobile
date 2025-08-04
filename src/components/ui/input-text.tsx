import clsx from 'clsx';
import * as React from 'react';
import type { TextInput, TextInputProps } from 'react-native';
import { I18nManager, StyleSheet, View } from 'react-native';
import { TextInput as NTextInput } from 'react-native';
import { tv } from 'tailwind-variants';

import { type TxKeyPath } from '@/lib';

import { Text } from './text';

const inputTv = tv({
  slots: {
    container: 'mb-2',
    label: 'mb-3 text-base font-bold text-black',
  },
  variants: {
    error: {
      true: {
        label: 'text-error ',
      },
    },
  },
  defaultVariants: {
    error: false,
  },
});

export interface NInputProps extends TextInputProps {
  label?: string;
  labelStyle?: string;
  disabled?: boolean;
  required?: boolean;
  error?: TxKeyPath;
  className?: string;
  inputAreaType?: 'textInput' | 'textArea';
  icon?: React.ReactNode;
}

export const InputText = React.forwardRef<TextInput, NInputProps>(
  (props, ref) => {
    const {
      label,
      error,
      testID,
      className,
      labelStyle,
      disabled = false,
      required = false,
      inputAreaType = 'textInput',
      icon,
      ...inputProps
    } = props;
    const onBlur = React.useCallback(() => {}, []);
    const onFocus = React.useCallback(() => {}, []);

    const styles = React.useMemo(
      () =>
        inputTv({
          error: Boolean(error),
        }),
      [error]
    );

    return (
      <View className={styles.container({ className })}>
        {label && (
          <View className="flex w-full flex-row justify-start">
            <Text
              testID={testID ? `${testID}-label` : undefined}
              className={clsx(
                styles.label(),
                labelStyle ? labelStyle : 'text-base',
                disabled && 'text-description'
              )}
            >
              {label}
            </Text>
            {required && <Text className="text-primary">*</Text>}
          </View>
        )}
        {icon && (
          <View
            style={{
              transform: I18nManager.isRTL ? 'rotate(180deg)' : '',
            }}
            className="absolute inset-y-0 left-0  z-10 w-10 items-center justify-center"
          >
            {icon}
          </View>
        )}
        <View
          style={{ height: 64, minHeight: 64 }}
          className={clsx(
            'flex-row items-center rounded-2xl border border-gray-300 bg-gray-100 px-4',
            error && 'border-2 border-red-500 bg-red-50',
            icon && 'pl-10'
          )}
        >
          <NTextInput
            multiline={inputAreaType === 'textArea'}
            numberOfLines={4}
            testID={testID}
            ref={ref}
            placeholderTextColor="#9CA3AF"
            className="flex-1 text-base text-gray-900"
            onBlur={onBlur}
            onFocus={onFocus}
            aria-disabled={disabled}
            {...inputProps}
            style={StyleSheet.flatten([
              { writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
              inputProps.style,
            ])}
            showSoftInputOnFocus={!disabled}
            caretHidden={disabled}
          />
        </View>
        {error && (
          <Text
            testID={testID ? `${testID}-error` : undefined}
            className="text-error text-xs color-red-500"
            tx={error}
          />
        )}
      </View>
    );
  }
);
