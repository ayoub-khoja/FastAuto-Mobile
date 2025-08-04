import { useRef, useState } from 'react';
import { type TextInput } from 'react-native';

export const useCodeInput = () => {
  const [code, setCode] = useState(['', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (value: string, index: number) => {
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  return {
    code,
    setCode,
    inputRefs,
    isSubmitting,
    setIsSubmitting,
    handleChange,
  };
};
