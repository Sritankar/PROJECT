import axios from 'axios';
import { ApiResponse, PinCodeData, UdyamFormData } from '../types/udyam';

// Mock PIN code data for demo purposes
const mockPinCodeData: Record<string, PinCodeData> = {
  '110001': { pincode: '110001', city: 'New Delhi', state: 'Delhi', district: 'Central Delhi' },
  '400001': { pincode: '400001', city: 'Mumbai', state: 'Maharashtra', district: 'Mumbai' },
  '700001': { pincode: '700001', city: 'Kolkata', state: 'West Bengal', district: 'Kolkata' },
  '600001': { pincode: '600001', city: 'Chennai', state: 'Tamil Nadu', district: 'Chennai' },
  '560001': { pincode: '560001', city: 'Bangalore', state: 'Karnataka', district: 'Bangalore Urban' },
  '500001': { pincode: '500001', city: 'Hyderabad', state: 'Telangana', district: 'Hyderabad' },
  '411001': { pincode: '411001', city: 'Pune', state: 'Maharashtra', district: 'Pune' },
  '380001': { pincode: '380001', city: 'Ahmedabad', state: 'Gujarat', district: 'Ahmedabad' },
};

export const apiService = {
  // Step 1: Send OTP to Aadhaar linked mobile
  sendOTP: async (aadhaarNumber: string, mobileNumber: string): Promise<ApiResponse<void>> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock validation
    if (aadhaarNumber.length !== 12 || mobileNumber.length !== 10) {
      return {
        success: false,
        errors: [{ field: 'aadhaar', message: 'Invalid Aadhaar or mobile number' }]
      };
    }

    return { success: true, message: 'OTP sent successfully' };
  },

  // Step 1: Verify OTP
  verifyOTP: async (aadhaarNumber: string, otp: string): Promise<ApiResponse<void>> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock OTP verification (accept 123456 as valid OTP)
    if (otp !== '123456') {
      return {
        success: false,
        errors: [{ field: 'otp', message: 'Invalid OTP. Use 123456 for demo.' }]
      };
    }

    return { success: true, message: 'OTP verified successfully' };
  },

  // Step 2: Validate PAN
  validatePAN: async (panNumber: string): Promise<ApiResponse<{ name: string }>> => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Mock PAN validation
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panPattern.test(panNumber)) {
      return {
        success: false,
        errors: [{ field: 'pan', message: 'Invalid PAN format' }]
      };
    }

    // Return mock name for demo
    return {
      success: true,
      data: { name: 'JOHN DOE' },
      message: 'PAN validated successfully'
    };
  },

  // Get location data from PIN code
  getLocationByPinCode: async (pinCode: string): Promise<ApiResponse<PinCodeData>> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const locationData = mockPinCodeData[pinCode];
    if (!locationData) {
      return {
        success: false,
        errors: [{ field: 'pinCode', message: 'Invalid PIN code' }]
      };
    }

    return { success: true, data: locationData };
  },

  // Submit final form
  submitForm: async (formData: UdyamFormData): Promise<ApiResponse<{ registrationId: string }>> => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock submission
    return {
      success: true,
      data: { registrationId: 'UDYAM-' + Date.now() },
      message: 'Application submitted successfully'
    };
  }
};