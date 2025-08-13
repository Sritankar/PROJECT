import { validateField, validateForm, validationRules } from '../utils/validation';

describe('Validation Rules', () => {
  describe('validateField', () => {
    test('should validate Aadhaar number correctly', () => {
      // Valid Aadhaar numbers
      expect(validateField('aadhaar', '234567891234')).toBeNull();
      expect(validateField('aadhaar', '987654321098')).toBeNull();
      
      // Invalid Aadhaar numbers
      expect(validateField('aadhaar', '123456789012')).toBe(validationRules.aadhaar.message);
      expect(validateField('aadhaar', '034567891234')).toBe(validationRules.aadhaar.message);
      expect(validateField('aadhaar', '12345678901')).toBe(validationRules.aadhaar.message);
      expect(validateField('aadhaar', '1234567890123')).toBe(validationRules.aadhaar.message);
      expect(validateField('aadhaar', '')).toBe('This field is required');
    });

    test('should validate PAN number correctly', () => {
      // Valid PAN numbers
      expect(validateField('pan', 'ABCDE1234F')).toBeNull();
      expect(validateField('pan', 'ZYXWV9876Q')).toBeNull();
      
      // Invalid PAN numbers
      expect(validateField('pan', 'ABCD1234F')).toBe(validationRules.pan.message);
      expect(validateField('pan', 'ABCDE12345')).toBe(validationRules.pan.message);
      expect(validateField('pan', 'abcde1234f')).toBe(validationRules.pan.message);
      expect(validateField('pan', 'ABC DE1234F')).toBe(validationRules.pan.message);
      expect(validateField('pan', '')).toBe('This field is required');
    });

    test('should validate mobile number correctly', () => {
      // Valid mobile numbers
      expect(validateField('mobile', '9876543210')).toBeNull();
      expect(validateField('mobile', '8123456789')).toBeNull();
      expect(validateField('mobile', '7000000000')).toBeNull();
      expect(validateField('mobile', '6999999999')).toBeNull();
      
      // Invalid mobile numbers
      expect(validateField('mobile', '5876543210')).toBe(validationRules.mobile.message);
      expect(validateField('mobile', '987654321')).toBe(validationRules.mobile.message);
      expect(validateField('mobile', '98765432100')).toBe(validationRules.mobile.message);
      expect(validateField('mobile', '0876543210')).toBe(validationRules.mobile.message);
      expect(validateField('mobile', '')).toBe('This field is required');
    });

    test('should validate OTP correctly', () => {
      // Valid OTP
      expect(validateField('otp', '123456')).toBeNull();
      expect(validateField('otp', '000000')).toBeNull();
      expect(validateField('otp', '999999')).toBeNull();
      
      // Invalid OTP
      expect(validateField('otp', '12345')).toBe(validationRules.otp.message);
      expect(validateField('otp', '1234567')).toBe(validationRules.otp.message);
      expect(validateField('otp', 'abcdef')).toBe(validationRules.otp.message);
      expect(validateField('otp', '')).toBe('This field is required');
    });

    test('should validate PIN code correctly', () => {
      // Valid PIN codes
      expect(validateField('pinCode', '110001')).toBeNull();
      expect(validateField('pinCode', '999999')).toBeNull();
      expect(validateField('pinCode', '123456')).toBeNull();
      
      // Invalid PIN codes
      expect(validateField('pinCode', '012345')).toBe(validationRules.pinCode.message);
      expect(validateField('pinCode', '11000')).toBe(validationRules.pinCode.message);
      expect(validateField('pinCode', '1100011')).toBe(validationRules.pinCode.message);
      expect(validateField('pinCode', 'abcdef')).toBe(validationRules.pinCode.message);
      expect(validateField('pinCode', '')).toBe('This field is required');
    });

    test('should validate name correctly', () => {
      // Valid names
      expect(validateField('name', 'John Doe')).toBeNull();
      expect(validateField('name', 'A B')).toBeNull();
      expect(validateField('name', 'Mary Jane Watson Smith')).toBeNull();
      
      // Invalid names
      expect(validateField('name', 'A')).toBe(validationRules.name.message);
      expect(validateField('name', 'John123')).toBe(validationRules.name.message);
      expect(validateField('name', 'John@Doe')).toBe(validationRules.name.message);
      expect(validateField('name', 'A'.repeat(51))).toBe(validationRules.name.message);
      expect(validateField('name', '')).toBe('This field is required');
    });
  });

  describe('validateForm', () => {
    test('should validate all fields in a form', () => {
      const formData = {
        aadhaarNumber: '234567891234',
        mobileNumber: '9876543210',
        panNumber: 'ABCDE1234F',
        entrepreneurName: 'John Doe'
      };
      
      const requiredFields = ['aadhaarNumber', 'mobileNumber', 'panNumber', 'entrepreneurName'];
      const errors = validateForm(formData, requiredFields);
      
      expect(Object.keys(errors)).toHaveLength(0);
    });

    test('should return errors for invalid form data', () => {
      const formData = {
        aadhaarNumber: '123456789012', // Invalid (starts with 1)
        mobileNumber: '1234567890',    // Invalid (starts with 1)
        panNumber: 'INVALID',          // Invalid format
        entrepreneurName: ''           // Empty
      };
      
      const requiredFields = ['aadhaarNumber', 'mobileNumber', 'panNumber', 'entrepreneurName'];
      const errors = validateForm(formData, requiredFields);
      
      expect(Object.keys(errors)).toHaveLength(4);
      expect(errors.aadhaarNumber).toBe(validationRules.aadhaar.message);
      expect(errors.mobileNumber).toBe(validationRules.mobile.message);
      expect(errors.panNumber).toBe(validationRules.pan.message);
      expect(errors.entrepreneurName).toBe('This field is required');
    });

    test('should handle missing fields', () => {
      const formData = {
        aadhaarNumber: '234567891234'
      };
      
      const requiredFields = ['aadhaarNumber', 'mobileNumber'];
      const errors = validateForm(formData, requiredFields);
      
      expect(Object.keys(errors)).toHaveLength(1);
      expect(errors.mobileNumber).toBe('This field is required');
    });
  });
});
</parameter>