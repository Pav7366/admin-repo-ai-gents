import React from 'react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  claimId: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, claimId }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Settlement Approved</h3>
        <p className="text-sm text-slate-500 mb-6 font-medium">
          Claim <span className="font-mono font-bold text-blue-600">{claimId}</span> has been successfully processed and moved to history.
        </p>
        
        <button 
          onClick={onClose}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-xs tracking-widest uppercase hover:bg-blue-600 transition-all shadow-lg shadow-slate-200"
        >
          Return to Queue
        </button>
      </div>
    </div>
  );
};

export default SuccessModal;