// utils/passwordValidation.ts

export const validatePassword = (password: string) => {
  const letterCountValid =
    /[A-Za-z]/.test(password) && password.replace(/[^A-Za-z]/g, '').length >= 8;
  const letterNumberValid = /[A-Za-z]/.test(password) && /\d/.test(password);
  const specialCharValid = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return {
    letterCount: letterCountValid,
    letterNumber: letterNumberValid,
    specialChar: specialCharValid,
  };
};
