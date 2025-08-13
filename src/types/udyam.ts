export interface UdyamFormData {
  // Step 1: Aadhaar Validation
  aadhaarNumber: string;
  otp: string;
  mobileNumber: string;
  
  // Step 2: PAN Validation
  panNumber: string;
  entrepreneurName: string;
  enterpriseName: string;
  address: string;
  pinCode: string;
  city: string;
  state: string;
  district: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  errors?: ValidationError[];
  message?: string;
}

export interface PinCodeData {
  pincode: string;
  city: string;
  state: string;
  district: string;
}