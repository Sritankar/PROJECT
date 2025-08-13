import React, { useState, useEffect } from 'react';
import { CreditCard, MapPin, User } from 'lucide-react';
import FormField from './FormField';
import LoadingButton from './LoadingButton';
import { validateField } from '../utils/validation';
import { apiService } from '../services/api';
import { UdyamFormData } from '../types/udyam';

interface Step2Props {
  onNext: (data: Partial<UdyamFormData>) => void;
  onBack: () => void;
  initialData?: Partial<UdyamFormData>;
}

const Step2PANValidation: React.FC<Step2Props> = ({ onNext, onBack, initialData }) => {
  const [formData, setFormData] = useState({
    panNumber: '',
    entrepreneurName: '',
    enterpriseName: '',
    address: '',
    pinCode: '',
    city: '',
    state: '',
    district: '',
    ...initialData
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [panValidated, setPanValidated] = useState(false);
  const [pinCodeLoading, setPinCodeLoading] = useState(false);

  const validatePAN = async () => {
    const panError = validateField('pan', formData.panNumber);
    if (panError) {
      setErrors({ panNumber: panError });
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.validatePAN(formData.panNumber);
      if (response.success && response.data) {
        setFormData(prev => ({ ...prev, entrepreneurName: response.data!.name }));
        setPanValidated(true);
        setErrors({});
      } else {
        const errorObj: Record<string, string> = {};
        response.errors?.forEach(error => {
          errorObj[error.field] = error.message;
        });
        setErrors(errorObj);
      }
    } catch (error) {
      setErrors({ panNumber: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handlePinCodeChange = async (pinCode: string) => {
    setFormData(prev => ({ ...prev, pinCode, city: '', state: '', district: '' }));
    
    if (pinCode.length === 6) {
      const pinError = validateField('pinCode', pinCode);
      if (!pinError) {
        setPinCodeLoading(true);
        try {
          const response = await apiService.getLocationByPinCode(pinCode);
          if (response.success && response.data) {
            setFormData(prev => ({
              ...prev,
              city: response.data!.city,
              state: response.data!.state,
              district: response.data!.district
            }));
            setErrors(prev => ({ ...prev, pinCode: '' }));
          } else {
            setErrors(prev => ({ ...prev, pinCode: 'Invalid PIN code' }));
          }
        } catch (error) {
          setErrors(prev => ({ ...prev, pinCode: 'Failed to fetch location data' }));
        } finally {
          setPinCodeLoading(false);
        }
      }
    }
  };

  const handleSubmit = async () => {
    const requiredFields = ['panNumber', 'entrepreneurName', 'enterpriseName', 'address', 'pinCode'];
    const newErrors: Record<string, string> = {};
    
    requiredFields.forEach(field => {
      const error = validateField(
        field === 'panNumber' ? 'pan' : 
        field === 'entrepreneurName' ? 'name' : 
        field === 'enterpriseName' ? 'name' : 
        field === 'pinCode' ? 'pinCode' : field,
        formData[field as keyof typeof formData]
      );
      if (error) {
        newErrors[field] = error;
      }
    });

    if (!formData.city || !formData.state) {
      newErrors.pinCode = 'Please enter a valid PIN code';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onNext(formData);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CreditCard className="h-8 w-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">PAN & Business Details</h2>
        <p className="text-gray-600">Verify your PAN and provide business information</p>
      </div>

      <div className="space-y-6">
        {/* PAN Validation Section */}
        <div className="border-b pb-6">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">PAN Verification</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              label="PAN Number"
              value={formData.panNumber}
              onChange={(value) => setFormData(prev => ({ ...prev, panNumber: value.toUpperCase() }))}
              error={errors.panNumber}
              placeholder="ABCDE1234F"
              maxLength={10}
              disabled={panValidated}
              required
            />
            
            {!panValidated ? (
              <div className="flex items-end">
                <LoadingButton
                  onClick={validatePAN}
                  loading={loading}
                  className="w-full"
                >
                  Validate PAN
                </LoadingButton>
              </div>
            ) : (
              <FormField
                label="Entrepreneur Name"
                value={formData.entrepreneurName}
                onChange={(value) => setFormData(prev => ({ ...prev, entrepreneurName: value }))}
                error={errors.entrepreneurName}
                disabled
                required
              />
            )}
          </div>

          {panValidated && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700 text-sm">✓ PAN verified successfully</p>
            </div>
          )}
        </div>

        {/* Business Details Section */}
        {panValidated && (
          <>
            <div className="border-b pb-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Business Information</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <FormField
                  label="Enterprise Name"
                  value={formData.enterpriseName}
                  onChange={(value) => setFormData(prev => ({ ...prev, enterpriseName: value }))}
                  error={errors.enterpriseName}
                  placeholder="Enter your business name"
                  required
                />
                
                <FormField
                  label="Business Address"
                  value={formData.address}
                  onChange={(value) => setFormData(prev => ({ ...prev, address: value }))}
                  error={errors.address}
                  placeholder="Enter complete business address"
                  required
                />
              </div>
            </div>

            {/* Location Details Section */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Location Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="PIN Code"
                  value={formData.pinCode}
                  onChange={handlePinCodeChange}
                  error={errors.pinCode}
                  placeholder="Enter 6-digit PIN code"
                  maxLength={6}
                  required
                />
                
                <FormField
                  label="City"
                  value={formData.city}
                  onChange={() => {}}
                  placeholder={pinCodeLoading ? "Loading..." : "Auto-filled from PIN code"}
                  disabled
                />
                
                <FormField
                  label="State"
                  value={formData.state}
                  onChange={() => {}}
                  placeholder={pinCodeLoading ? "Loading..." : "Auto-filled from PIN code"}
                  disabled
                />
                
                <FormField
                  label="District"
                  value={formData.district}
                  onChange={() => {}}
                  placeholder={pinCodeLoading ? "Loading..." : "Auto-filled from PIN code"}
                  disabled
                />
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-6">
              <LoadingButton
                onClick={onBack}
                variant="secondary"
                loading={false}
                className="flex-1"
              >
                Back
              </LoadingButton>
              
              <LoadingButton
                onClick={handleSubmit}
                loading={false}
                className="flex-1"
              >
                Complete Registration
              </LoadingButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Step2PANValidation;