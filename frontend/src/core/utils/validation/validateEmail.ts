/**
 * @utility validateEmail
 * @summary Validates email format using regex
 * @domain core
 * @category validation
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
