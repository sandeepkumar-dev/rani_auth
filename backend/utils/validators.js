const validator = require('validator');

// Email validation
const isValidEmail = (email) => {
  return validator.isEmail(email) && validator.normalizeEmail(email);
};

// Password validation
const isValidPassword = (password) => {
  return (
    validator.isLength(password, { min: 6 }) &&
    /[A-Z]/.test(password) && // At least one uppercase letter
    /[a-z]/.test(password) && // At least one lowercase letter
    /[0-9]/.test(password) && // At least one number
    /[!@#$%^&*(),.?":{}|<>]/.test(password) // At least one special character
  );
};

// Phone number validation (basic international format)
const isValidPhone = (phone) => {
  // Remove all non-digit characters except +
  const cleanedPhone = phone.replace(/[^\d+]/g, '');
  
  return validator.isMobilePhone(cleanedPhone, 'any', { strictMode: false });
};

// Name validation
const isValidName = (name) => {
  return (
    validator.isLength(name, { min: 2, max: 50 }) &&
    validator.matches(name, /^[a-zA-Z\s\-']+$/) // Only letters, spaces, hyphens, and apostrophes
  );
};

// URL validation
const isValidURL = (url) => {
  return validator.isURL(url, {
    require_protocol: true,
    require_valid_protocol: true,
    protocols: ['http', 'https']
  });
};

// Date validation
const isValidDate = (date) => {
  return validator.isDate(date, {
    format: 'YYYY-MM-DD',
    strictMode: true,
    delimiters: ['-']
  });
};

// Number validation
const isValidNumber = (number, options = {}) => {
  const { min, max, isInteger = false } = options;
  
  if (isInteger && !validator.isInt(number.toString())) {
    return false;
  }
  
  if (!isInteger && !validator.isFloat(number.toString())) {
    return false;
  }
  
  const num = parseFloat(number);
  
  if (min !== undefined && num < min) {
    return false;
  }
  
  if (max !== undefined && num > max) {
    return false;
  }
  
  return true;
};

// Empty field validation
const isEmpty = (value) => {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && validator.isEmpty(value.trim())) ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === 'object' && Object.keys(value).length === 0)
  );
};

// Trim and sanitize string
const sanitizeString = (str) => {
  if (typeof str !== 'string') return str;
  
  return validator.trim(validator.escape(str));
};

// Validate and sanitize object
const sanitizeObject = (obj) => {
  const sanitized = {};
  
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map(item => 
        typeof item === 'string' ? sanitizeString(item) : item
      );
    } else {
      sanitized[key] = value;
    }
  }
  
  return sanitized;
};

// Custom validation messages
const validationMessages = {
  email: 'Please provide a valid email address',
  password: 'Password must be at least 6 characters long and include uppercase, lowercase, number, and special character',
  phone: 'Please provide a valid phone number',
  name: 'Name must be 2-50 characters long and contain only letters, spaces, hyphens, and apostrophes',
  required: 'This field is required',
  url: 'Please provide a valid URL',
  date: 'Please provide a valid date (YYYY-MM-DD)',
  number: 'Please provide a valid number',
  min: (min) => `Value must be at least ${min}`,
  max: (max) => `Value must be at most ${max}`,
  length: (min, max) => `Must be between ${min} and ${max} characters`
};

// Comprehensive validation function
const validateUserRegistration = (userData) => {
  const errors = [];

  // First name validation
  if (isEmpty(userData.firstName)) {
    errors.push({ field: 'firstName', message: validationMessages.required });
  } else if (!isValidName(userData.firstName)) {
    errors.push({ field: 'firstName', message: validationMessages.name });
  }

  // Last name validation
  if (isEmpty(userData.lastName)) {
    errors.push({ field: 'lastName', message: validationMessages.required });
  } else if (!isValidName(userData.lastName)) {
    errors.push({ field: 'lastName', message: validationMessages.name });
  }

  // Email validation
  if (isEmpty(userData.email)) {
    errors.push({ field: 'email', message: validationMessages.required });
  } else if (!isValidEmail(userData.email)) {
    errors.push({ field: 'email', message: validationMessages.email });
  }

  // Phone validation
  if (isEmpty(userData.phone)) {
    errors.push({ field: 'phone', message: validationMessages.required });
  } else if (!isValidPhone(userData.phone)) {
    errors.push({ field: 'phone', message: validationMessages.phone });
  }

  // Password validation
  if (isEmpty(userData.password)) {
    errors.push({ field: 'password', message: validationMessages.required });
  } else if (!isValidPassword(userData.password)) {
    errors.push({ field: 'password', message: validationMessages.password });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validate login data
const validateLogin = (credentials) => {
  const errors = [];

  if (isEmpty(credentials.email)) {
    errors.push({ field: 'email', message: validationMessages.required });
  } else if (!isValidEmail(credentials.email)) {
    errors.push({ field: 'email', message: validationMessages.email });
  }

  if (isEmpty(credentials.password)) {
    errors.push({ field: 'password', message: validationMessages.required });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validate password reset
const validatePasswordReset = (data) => {
  const errors = [];

  if (isEmpty(data.token)) {
    errors.push({ field: 'token', message: 'Reset token is required' });
  }

  if (isEmpty(data.newPassword)) {
    errors.push({ field: 'newPassword', message: validationMessages.required });
  } else if (!isValidPassword(data.newPassword)) {
    errors.push({ field: 'newPassword', message: validationMessages.password });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Export all functions
module.exports = {
  // Validation functions
  isValidEmail,
  isValidPassword,
  isValidPhone,
  isValidName,
  isValidURL,
  isValidDate,
  isValidNumber,
  isEmpty,
  
  // Sanitization functions
  sanitizeString,
  sanitizeObject,
  
  // Validation messages
  validationMessages,
  
  // Comprehensive validators
  validateUserRegistration,
  validateLogin,
  validatePasswordReset,
  
  // Helper function to format validation errors for response
  formatValidationErrors: (errors) => {
    return errors.map(error => ({
      field: error.field,
      message: error.message
    }));
  }
};