export const validationRules = {
  aadhaar: {
    pattern: /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/,
    message: 'Aadhaar number must be 12 digits and cannot start with 0 or 1'
  },
  pan: {
    pattern: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
    message: 'PAN must be in format: ABCDE1234F (5 letters, 4 digits, 1 letter)'
  },
  mobile: {
    pattern: /^[6-9]\d{9}$/,
    message: 'Mobile number must be 10 digits starting with 6, 7, 8, or 9'
  },
  otp: {
    pattern: /^[0-9]{6}$/,
    message: 'OTP must be 6 digits'
  },
  pinCode: {
    pattern: /^[1-9][0-9]{5}$/,
    message: 'PIN code must be 6 digits and cannot start with 0'
  },
  name: {
    pattern: /^[A-Za-z\s]{2,50}$/,
    message: 'Name must contain only letters and spaces (2-50 characters)'
  }
};

export const validateField = (field: string, value: string): string | null => {
  if (!value || value.trim() === '') {
    return 'This field is required';
  }

  const rule = validationRules[field as keyof typeof validationRules];
  if (rule && !rule.pattern.test(value.trim())) {
    return rule.message;
  }

  return null;
};

export const validateForm = (data: Record<string, string>, requiredFields: string[]) => {
  const errors: Record<string, string> = {};
  
  requiredFields.forEach(field => {
    const error = validateField(field, data[field] || '');
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
};