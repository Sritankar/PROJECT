import React, { useState } from 'react';
import { Phone, Shield, Send } from 'lucide-react';
import FormField from './FormField';
import LoadingButton from './LoadingButton';
import { validateField } from '../utils/validation';
import { apiService } from '../services/api';

interface Step1Props {
  onNext: (data: { aadhaarNumber: string; mobileNumber: string }) => void;
}

const Step1AadhaarValidation: React.FC<Step1Props> = ({ onNext }) => {
  const [formData, setFormData] = useState({
    aadhaarNumber: '',
    mobileNumber: '',
    otp: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  const validateAndSendOTP = async () => {
    const newErrors: Record<string, string> = {};
    
    const aadhaarError = validateField('aadhaar', formData.aadhaarNumber);
    const mobileError = validateField('mobile', formData.mobileNumber);
    
    if (aadhaarError) newErrors.aadhaarNumber = aadhaarError;
    if (mobileError) newErrors.mobileNumber = mobileError;

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      try {
        const response = await apiService.sendOTP(formData.aadhaarNumber, formData.mobileNumber);
        if (response.success) {
          setOtpSent(true);
        } else {
          const errorObj: Record<string, string> = {};
          response.errors?.forEach(error => {
            errorObj[error.field] = error.message;
          });
          setErrors(errorObj);
        }
      } catch (error) {
        setErrors({ general: 'Network error. Please try again.' });
      } finally {
        setLoading(false);
      }
    }
  };

  const verifyOTPAndProceed = async () => {
    const otpError = validateField('otp', formData.otp);
    if (otpError) {
      setErrors({ otp: otpError });
      return;
    }

    setOtpLoading(true);
    try {
      const response = await apiService.verifyOTP(formData.aadhaarNumber, formData.otp);
      if (response.success) {
        onNext({
          aadhaarNumber: formData.aadhaarNumber,
          mobileNumber: formData.mobileNumber
        });
      } else {
        const errorObj: Record<string, string> = {};
        response.errors?.forEach(error => {
          errorObj[error.field] = error.message;
        });
        setErrors(errorObj);
      }
    } catch (error) {
      setErrors({ otp: 'Network error. Please try again.' });
    } finally {
      setOtpLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Aadhaar Verification</h2>
        <p className="text-gray-600">Enter your Aadhaar and mobile number to begin</p>
      </div>

      <div className="space-y-6">
        {!otpSent ? (
          <>
            <FormField
              label="Aadhaar Number"
              value={formData.aadhaarNumber}
              onChange={(value) => setFormData(prev => ({ ...prev, aadhaarNumber: value }))}
              error={errors.aadhaarNumber}
              placeholder="XXXX XXXX XXXX"
              maxLength={12}
              required
            />

            <FormField
              label="Mobile Number"
              value={formData.mobileNumber}
              onChange={(value) => setFormData(prev => ({ ...prev, mobileNumber: value }))}
              error={errors.mobileNumber}
              placeholder="Enter 10-digit mobile number"
              maxLength={10}
              required
            />

            {errors.general && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{errors.general}</p>
              </div>
            )}

            <LoadingButton
              onClick={validateAndSendOTP}
              loading={loading}
              className="w-full"
            >
              <Send size={16} />
              Send OTP
            </LoadingButton>
          </>
        ) : (
          <>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-green-600" />
                <p className="text-green-700 text-sm">
                  OTP sent to mobile number ending with ***{formData.mobileNumber.slice(-3)}
                </p>
              </div>
            </div>

            <FormField
              label="Enter OTP"
              value={formData.otp}
              onChange={(value) => setFormData(prev => ({ ...prev, otp: value }))}
              error={errors.otp}
              placeholder="Enter 6-digit OTP"
              maxLength={6}
              required
            />

            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">
                Use <span className="font-mono font-semibold text-blue-600">123456</span> for demo
              </p>
            </div>

            <div className="space-y-3">
              <LoadingButton
                onClick={verifyOTPAndProceed}
                loading={otpLoading}
                className="w-full"
              >
                Verify OTP & Continue
              </LoadingButton>
              
              <button
                onClick={() => setOtpSent(false)}
                className="w-full text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200"
              >
                ← Back to Aadhaar Entry
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Step1AadhaarValidation;