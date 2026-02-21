import React from 'react';
import { useNavigate } from 'react-router-dom';

import type { Claim } from '../types';

interface ClaimsTableProps {
  claims: Claim[];
}

const ClaimsTable: React.FC<ClaimsTableProps> = ({ claims }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Claim ID</th>
            <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Policyholder</th>
            <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Vehicle</th>
            <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Estimate</th>
            <th className="p-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {claims.map((claim) => (
            <tr key={claim.id} className="hover:bg-slate-50 transition-colors">
              <td className="p-4 font-mono text-xs text-blue-600 font-bold">{claim.id}</td>
              {/* ✅ Fixed: using 'name' instead of 'policyholder' */}
              <td className="p-4 text-sm font-bold text-slate-800">{claim.name}</td>
              <td className="p-4 text-sm text-slate-600">{claim.vehicle}</td>
              {/* ✅ Fixed: using 'aiEstimate' instead of 'estimate' */}
              <td className="p-4 text-sm font-black text-slate-900">₹{claim.aiEstimate}</td>
              <td className="p-4 text-right">
                <button 
                  onClick={() => navigate(`/admin/review/${claim.id}`)}
                  className="bg-slate-900 text-white px-4 py-1.5 rounded text-[10px] font-black tracking-widest hover:bg-blue-600 transition-all uppercase"
                >
                  Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default ClaimsTable;