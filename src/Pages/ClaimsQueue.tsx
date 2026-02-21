import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusTabs from '../componenets/Shared/StatusTabs';
import type { Claim, ClaimStatus } from '../features/claims/types';
import { MOCK_CLAIMS } from '../features/claims/Mockclaims';

const ClaimsQueuePage = () => {
  const [activeTab, setActiveTab] = useState<ClaimStatus>('Pending');
  const [claims, setClaims] = useState<Claim[]>(MOCK_CLAIMS);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchApiData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://yv98e2hfo6.execute-api.us-east-1.amazonaws.com/teststage/claims');
      const data = await response.json();
      
      if (Array.isArray(data)) {
        const mappedApiClaims: Claim[] = data.map((c: any) => {
          // Normalize PENDING -> Pending
          const rawStatus = c.ClaimStatus || c['Status'] || c.status || 'PENDING';
          const normalizedStatus = rawStatus.charAt(0).toUpperCase() + rawStatus.slice(1).toLowerCase();

          return {
            // ✅ EXACT MATCHING TO API LABELS CHECKED VIA FETCH
            id: c.ClaimID || c['Claim ID'] || c.id,
            name: c.CustomerName || c['Customer Name'] || 'Unknown Customer',
            vehicle: c.VehicleName || c['Vehicle Name'] || 'Unknown Vehicle',
            dateSubmitted: c.DateSubmitted || c['Date Submitted'] || '15 Feb 2026',
            aiEstimate: Number(c.TotalEstimatedCost || c['Total Estimated Cost']) || 0,
            status: normalizedStatus as ClaimStatus
          };
        });
        setClaims([...MOCK_CLAIMS, ...mappedApiClaims]);
      }
    } catch (err) {
      console.error("Sync error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApiData(); }, []);

  const filteredClaims = claims.filter(c => c.status === activeTab);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <h1 className="text-3xl font-black text-slate-900 uppercase">Claims Queue</h1>
        <StatusTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64 bg-white border border-slate-200 rounded-xl shadow-sm">
           <div className="flex flex-col items-center gap-3">
             <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
             <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Loading Claims...</p>
           </div>
        </div>
      ) : (

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-black text-slate-400 uppercase tracking-widest">
            <tr>
              <th className="p-4">Claim ID</th>
              <th className="p-4">Policyholder</th>
              <th className="p-4">Vehicle</th>
              <th className="p-4">AI Estimate</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredClaims.map((claim) => (
              <tr key={claim.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-mono text-xs text-blue-600 font-bold">{claim.id}</td>
                <td className="p-4 font-bold text-slate-800">{claim.name}</td>
                <td className="p-4 text-sm text-slate-600">{claim.vehicle}</td>
                <td className="p-4 font-black text-slate-900">₹{claim.aiEstimate.toLocaleString('en-IN')}</td>
                <td className="p-4 text-right">
                  <button onClick={() => navigate(`/admin/review/${claim.id}`)} className="bg-slate-900 text-white px-5 py-2 rounded text-[10px] font-black tracking-widest uppercase hover:bg-blue-600 transition-all">Review</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
};

export default ClaimsQueuePage;