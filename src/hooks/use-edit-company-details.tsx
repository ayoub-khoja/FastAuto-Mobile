import { useState } from 'react';

export function useEditableField(initialValue: string) {
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);

  const startEditing = () => setIsEditing(true);
  const stopEditing = () => setIsEditing(false);

  return {
    value,
    setValue,
    isEditing,
    startEditing,
    stopEditing,
  };
}
