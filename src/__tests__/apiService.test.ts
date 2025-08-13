import { apiService } from '../services/api';

// Mock setTimeout for testing
jest.useFakeTimers();

describe('API Service', () => {
  afterEach(() => {
    jest.clearAllTimers();
  });

  describe('sendOTP', () => {
    test('should return success for valid Aadhaar and mobile', async () => {
      const promise = apiService.sendOTP('234567891234', '9876543210');
      
      // Fast-forward time to resolve the promise
      jest.advanceTimersByTime(1500);
      
      const result = await promise;
      
      expect(result.success).toBe(true);
      expect(result.message).toBe('OTP sent successfully');
    });

    test('should return error for invalid Aadhaar', async () => {
      const promise = apiService.sendOTP('12345', '9876543210');
      
      jest.advanceTimersByTime(1500);
      
      const result = await promise;
      
      expect(result.success).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors![0].field).toBe('aadhaar');
    });

    test('should return error for invalid mobile', async () => {
      const promise = apiService.sendOTP('234567891234', '12345');
      
      jest.advanceTimersByTime(1500);
      
      const result = await promise;
      
      expect(result.success).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors![0].field).toBe('aadhaar');
    });
  });

  describe('verifyOTP', () => {
    test('should return success for valid OTP (123456)', async () => {
      const promise = apiService.verifyOTP('234567891234', '123456');
      
      jest.advanceTimersByTime(1000);
      
      const result = await promise;
      
      expect(result.success).toBe(true);
      expect(result.message).toBe('OTP verified successfully');
    });

    test('should return error for invalid OTP', async () => {
      const promise = apiService.verifyOTP('234567891234', '654321');
      
      jest.advanceTimersByTime(1000);
      
      const result = await promise;
      
      expect(result.success).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors![0].field).toBe('otp');
      expect(result.errors![0].message).toContain('Invalid OTP');
    });
  });

  describe('validatePAN', () => {
    test('should return success with name for valid PAN', async () => {
      const promise = apiService.validatePAN('ABCDE1234F');
      
      jest.advanceTimersByTime(1200);
      
      const result = await promise;
      
      expect(result.success).toBe(true);
      expect(result.data?.name).toBe('JOHN DOE');
      expect(result.message).toBe('PAN validated successfully');
    });

    test('should return error for invalid PAN format', async () => {
      const promise = apiService.validatePAN('INVALID');
      
      jest.advanceTimersByTime(1200);
      
      const result = await promise;
      
      expect(result.success).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors![0].field).toBe('pan');
    });
  });

  describe('getLocationByPinCode', () => {
    test('should return location data for valid PIN code', async () => {
      const promise = apiService.getLocationByPinCode('110001');
      
      jest.advanceTimersByTime(800);
      
      const result = await promise;
      
      expect(result.success).toBe(true);
      expect(result.data?.city).toBe('New Delhi');
      expect(result.data?.state).toBe('Delhi');
      expect(result.data?.district).toBe('Central Delhi');
    });

    test('should return error for invalid PIN code', async () => {
      const promise = apiService.getLocationByPinCode('999999');
      
      jest.advanceTimersByTime(800);
      
      const result = await promise;
      
      expect(result.success).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors![0].field).toBe('pinCode');
    });
  });

  describe('submitForm', () => {
    test('should return success with registration ID', async () => {
      const mockFormData = {
        aadhaarNumber: '234567891234',
        otp: '123456',
        mobileNumber: '9876543210',
        panNumber: 'ABCDE1234F',
        entrepreneurName: 'JOHN DOE',
        enterpriseName: 'Test Enterprise',
        address: 'Test Address',
        pinCode: '110001',
        city: 'New Delhi',
        state: 'Delhi',
        district: 'Central Delhi'
      };

      const promise = apiService.submitForm(mockFormData);
      
      jest.advanceTimersByTime(2000);
      
      const result = await promise;
      
      expect(result.success).toBe(true);
      expect(result.data?.registrationId).toMatch(/^UDYAM-\d+$/);
      expect(result.message).toBe('Application submitted successfully');
    });
  });
});
</parameter>