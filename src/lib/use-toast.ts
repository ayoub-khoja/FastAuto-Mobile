import Toast from 'react-native-toast-message';

export type ToastType = 'success' | 'error' | 'info';

export function showToast({
  type = 'success',
  title,
  description,
  position = 'top',
  visibilityTime = 4000,
}: {
  type?: ToastType;
  title: string;
  description?: string;
  position?: 'top' | 'bottom';
  visibilityTime?: number;
}): void {
  Toast.show({
    type,
    text1: title,
    text2: description,
    position,
    visibilityTime,
  });
}

export function useToast() {
  return showToast;
}
