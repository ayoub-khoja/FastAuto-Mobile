import * as React from 'react';
import type {
  Control,
  FieldValues,
  Path,
  RegisterOptions,
} from 'react-hook-form';
import { useController } from 'react-hook-form';
import type { TextInputProps } from 'react-native';
import {
  I18nManager,
  StyleSheet,
  TextInput as NTextInput,
  View,
} from 'react-native';
import { tv } from 'tailwind-variants';

import { translate, type TxKeyPath } from '@/lib';

import { Text } from './text';

const inputTv = tv({
  slots: {
    container: 'mb-2',
    label: 'mb-3 text-base font-bold text-black', // ✅ Style du label (fixe, pas rouge)
    inputWrapper:
      'h-16 w-full flex-row items-center rounded-2xl border border-gray-200 bg-gray-100 px-4', // ✅ Hauteur 64px
    input: 'flex-1 text-base text-gray-900', // ✅ Police du champ comme PhoneNumberInput
  },
  variants: {
    focused: {
      true: {
        inputWrapper: 'border border-neutral-400 dark:border-neutral-300',
      },
    },
    error: {
      true: {
        inputWrapper: 'border border-red-500', // ✅ Seulement la bordure rouge
        // label: 'text-red-500', ⛔️ supprimé pour garder le label noir
      },
    },
    disabled: {
      true: {
        inputWrapper: 'bg-gray-100',
      },
    },
  },
  defaultVariants: {
    focused: false,
    error: false,
    disabled: false,
  },
});

export interface NInputProps extends TextInputProps {
  label?: string;
  disabled?: boolean;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

type TRule<T extends FieldValues> =
  | Omit<
      RegisterOptions<T>,
      'disabled' | 'valueAsNumber' | 'valueAsDate' | 'setValueAs'
    >
  | undefined;

export type RuleType<T extends FieldValues> = { [name in keyof T]: TRule<T> };

export type InputControllerType<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  rules?: RuleType<T>;
};

interface ControlledInputProps<T extends FieldValues>
  extends NInputProps,
    InputControllerType<T> {}

export const Input = React.forwardRef<NTextInput, NInputProps>((props, ref) => {
  const { label, error, testID, leftIcon, rightIcon, ...inputProps } = props;
  const [isFocused, setIsFocused] = React.useState(false);

  const onBlur = React.useCallback(() => setIsFocused(false), []);
  const onFocus = React.useCallback(() => setIsFocused(true), []);

  const styles = React.useMemo(
    () =>
      inputTv({
        error: Boolean(error),
        focused: isFocused,
        disabled: Boolean(props.disabled),
      }),
    [error, isFocused, props.disabled]
  );

  return (
    <View className={styles.container()}>
      {label && (
        <Text
          testID={testID ? `${testID}-label` : undefined}
          className={styles.label()} // ✅ label toujours noir
        >
          {label}
        </Text>
      )}

      <View className={styles.inputWrapper()}>
        {leftIcon && <View style={{ marginRight: 6 }}>{leftIcon}</View>}

        <NTextInput
          testID={testID}
          ref={ref}
          placeholderTextColor="#9CA3AF" // ✅ couleur placeholder
          className={styles.input()}
          onBlur={onBlur}
          onFocus={onFocus}
          {...inputProps}
          style={StyleSheet.flatten([
            {
              writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
              textAlign: I18nManager.isRTL ? 'right' : 'left',
              height: 64, // ✅ cohérent avec PhoneNumberInput
              width: '100%',
              paddingRight: rightIcon ? 36 : 10,
              fontWeight: 'normal',
            },
            inputProps.style,
          ])}
        />

        {rightIcon && <View style={{ marginLeft: 6 }}>{rightIcon}</View>}
      </View>

      {error && (
        <Text
          testID={testID ? `${testID}-error` : undefined}
          className="mt-1 text-sm text-red-500"
        >
          {(() => {
            const translated = translate(`commun.${error}` as TxKeyPath);
            return typeof translated === 'string' ? translated : error;
          })()}
        </Text>
      )}
    </View>
  );
});

export function ControlledInput<T extends FieldValues>(
  props: ControlledInputProps<T>
) {
  const { name, control, rules, ...inputProps } = props;
  const { field, fieldState } = useController({ control, name, rules });

  return (
    <Input
      ref={field.ref}
      autoCapitalize="none"
      onChangeText={field.onChange}
      value={(field.value as string) || ''}
      {...inputProps}
      error={fieldState.error?.message || undefined}
    />
  );
}
