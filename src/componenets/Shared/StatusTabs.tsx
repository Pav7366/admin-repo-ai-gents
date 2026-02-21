import React from 'react';
import type { ClaimStatus } from '../../features/claims/types';

interface StatusTabsProps {
  activeTab: ClaimStatus;
  onTabChange: (status: ClaimStatus) => void;
}

const StatusTabs: React.FC<StatusTabsProps> = ({ activeTab, onTabChange }) => {
  const statuses: ClaimStatus[] = ['Pending', 'Approved', 'Rejected','Flagged'];

  return (
    <div className="flex bg-slate-100 p-1 rounded-md w-fit border border-slate-300">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => onTabChange(status)}
          className={`px-8 py-2 rounded font-black text-xs transition-all tracking-widest ${
            activeTab === status
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-500 hover:text-green-800'
          }`}
        >
          {status.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default StatusTabs;