/**
 * FleetPulse Form Validation Utilities
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,15}$/;

export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || !String(value).trim()) {
    return `${fieldName} is required`;
  }
  return '';
};

export const validateEmail = (email) => {
  const requiredError = validateRequired(email, 'Email');
  if (requiredError) return requiredError;
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validatePhone = (phone) => {
  const requiredError = validateRequired(phone, 'Phone number');
  if (requiredError) return requiredError;
  if (!PHONE_REGEX.test(phone.trim())) {
    return 'Please enter a valid phone number';
  }
  return '';
};

export const validatePassword = (password, minLength = 6) => {
  const requiredError = validateRequired(password, 'Password');
  if (requiredError) return requiredError;
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  const requiredError = validateRequired(confirmPassword, 'Confirm Password');
  if (requiredError) return requiredError;
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegisterForm = ({
  name,
  email,
  phone,
  companyName,
  password,
  confirmPassword,
}) => {
  const errors = {};

  const nameError = validateRequired(name, 'Name');
  const emailError = validateEmail(email);
  const phoneError = validatePhone(phone);
  const companyError = validateRequired(companyName, 'Company Name');
  const passwordError = validatePassword(password);
  const confirmPasswordError = validateConfirmPassword(password, confirmPassword);

  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  if (companyError) errors.companyName = companyError;
  if (passwordError) errors.password = passwordError;
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
