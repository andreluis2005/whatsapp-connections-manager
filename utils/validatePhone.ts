export const validatePhone = (phone: string): boolean => {
  // Basic validation for Brazil mobile numbers: 11 digits
  const digits = phone.replace(/\D/g, '');
  return digits.length === 11;
};
