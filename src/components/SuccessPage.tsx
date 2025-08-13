import React from 'react';
import { CheckCircle, Download, Home } from 'lucide-react';

interface SuccessPageProps {
  registrationId: string;
  onRestart: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ registrationId, onRestart }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="h-12 w-12 text-green-600" />
      </div>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Registration Successful!</h2>
      
      <p className="text-gray-600 mb-6">
        Your Udyam registration application has been submitted successfully.
      </p>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-600 mb-2">Registration ID</p>
        <p className="font-mono font-semibold text-blue-600 text-lg">{registrationId}</p>
      </div>
      
      <div className="space-y-3">
        <button className="w-full flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
          <Download size={16} />
          Download Certificate
        </button>
        
        <button
          onClick={onRestart}
          className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors duration-200"
        >
          <Home size={16} />
          New Registration
        </button>
      </div>
      
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-sm">
          <strong>Note:</strong> Please save your registration ID for future reference. 
          You will receive an SMS and email confirmation shortly.
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;