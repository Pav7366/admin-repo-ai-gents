import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Home } from 'lucide-react';

const FinalSuccess: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const garageName = location.state?.garage?.name || 'the garage';
  const slot = location.state?.slot || { date: 'Tomorrow', time: '10:00 AM' };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-white h-[100dvh] flex flex-col shadow-2xl">
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Appointment Booked!</h2>
          <p className="text-gray-500 text-sm">Confirmation email sent.</p>
          
          <div className="mt-8 w-full bg-blue-50 p-6 rounded-2xl border border-blue-100 space-y-3">
            <div className="text-left">
              <p className="text-xs text-blue-600 font-bold uppercase mb-1">Service Location</p>
              <p className="font-bold text-gray-800 text-lg">{garageName}</p>
            </div>
            
            <div className="h-px bg-blue-200/50 w-full"></div>
            
            <div className="flex justify-between items-center text-left">
              <div>
                <p className="text-xs text-blue-600 font-bold uppercase mb-1">Confirmed Date</p>
                <p className="font-bold text-gray-800">{slot.date}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-blue-600 font-bold uppercase mb-1">Confirmed Time</p>
                <p className="font-bold text-gray-800">{slot.time}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5">
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-gray-900 text-white p-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
          >
            <Home size={20} /> Back to Home (Thank You)
          </button>
        </div>

      </div>
    </div>
  );
};

export default FinalSuccess;