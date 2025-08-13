import React, { useState } from 'react';
import ProgressBar from './components/ProgressBar';
import Step1AadhaarValidation from './components/Step1AadhaarValidation';
import Step2PANValidation from './components/Step2PANValidation';
import SuccessPage from './components/SuccessPage';
import { UdyamFormData } from './types/udyam';
import { apiService } from './services/api';
import { Building2 } from 'lucide-react';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UdyamFormData>>({});
  const [registrationId, setRegistrationId] = useState<string>('');

  const stepTitles = ['Aadhaar Verification', 'PAN & Business Details'];

  const handleStep1Complete = (data: { aadhaarNumber: string; mobileNumber: string }) => {
    setFormData(prev => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Complete = async (data: Partial<UdyamFormData>) => {
    const completeFormData = { ...formData, ...data } as UdyamFormData;
    
    try {
      const response = await apiService.submitForm(completeFormData);
      if (response.success && response.data) {
        setRegistrationId(response.data.registrationId);
        setCurrentStep(3);
      }
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleRestart = () => {
    setCurrentStep(1);
    setFormData({});
    setRegistrationId('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Udyam Registration</h1>
              <p className="text-sm text-gray-600">Ministry of MSME, Government of India</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {currentStep <= 2 && (
          <ProgressBar
            currentStep={currentStep}
            totalSteps={2}
            stepTitles={stepTitles}
          />
        )}

        <div className="mt-8">
          {currentStep === 1 && (
            <Step1AadhaarValidation onNext={handleStep1Complete} />
          )}
          
          {currentStep === 2 && (
            <Step2PANValidation
              onNext={handleStep2Complete}
              onBack={handleBack}
              initialData={formData}
            />
          )}
          
          {currentStep === 3 && (
            <SuccessPage
              registrationId={registrationId}
              onRestart={handleRestart}
            />
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-16 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Important Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Documents Required:</h4>
              <ul className="space-y-1">
                <li>• Aadhaar card of the entrepreneur</li>
                <li>• PAN card of the entrepreneur</li>
                <li>• Business address proof</li>
                <li>• Bank account details</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Benefits:</h4>
              <ul className="space-y-1">
                <li>• Easy access to credit</li>
                <li>• Government subsidies</li>
                <li>• Protection against delayed payments</li>
                <li>• Priority in government tenders</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t mt-16">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-gray-500">
            © 2024 Ministry of Micro, Small and Medium Enterprises, Government of India
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;