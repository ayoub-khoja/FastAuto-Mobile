import { useState } from 'react';
import { useForm } from 'react-hook-form';

// Define the hook for managing the client account form
const useClientAccount = () => {
  const { control, handleSubmit } = useForm<FormData>(); // Initialize react-hook-form control
  const [phoneNumber, setPhoneNumber] = useState<string>(''); // Initialize phoneNumber state

  // Handle phone number change
  const onPhoneNumberChange = (phone: string) => {
    setPhoneNumber(phone); // Update the phone number state
  };

  return {
    control,
    handleSubmit,
    phoneNumber,
    setPhoneNumber: onPhoneNumberChange, // Expose the phone number change handler
  };
};

export default useClientAccount;
