const { 
  isValidEmail, 
  sanitizeObject, 
  validateUserRegistration, 
  validateLogin, 
  validatePasswordReset 
} = require('../utils/validators');

const handleValidation = (validator) => {
  return (req, res, next) => {
    const validationResult = validator(req.body);
    
    if (!validationResult.isValid) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validationResult.errors
      });
    }
    
    // Sanitize data
    req.body = sanitizeObject(req.body);
    next();
  };
};

// Validation middleware functions
const registerValidation = handleValidation(validateUserRegistration);
const loginValidation = handleValidation(validateLogin);
const resetPasswordValidation = handleValidation(validatePasswordReset);

// Forgot password validation
const forgotPasswordValidation = (req, res, next) => {
  const { email } = req.body;
  const errors = [];

  if (!email) {
    errors.push({ field: 'email', message: 'Email is required' });
  } else if (!isValidEmail(email)) {
    errors.push({ field: 'email', message: 'Please provide a valid email' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors
    });
  }

  next();
};

module.exports = {
  registerValidation,
  loginValidation,
  resetPasswordValidation,
  forgotPasswordValidation
};