import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DamageAnalysisCard from '../features/claims/components/DamageAnalysisCard';
import EvidenceGallery from '../componenets/Shared/EvidenceGallery';
import DocumentViewer from '../features/claims/components/DocumentViewer';
import SuccessModal from '../componenets/Shared/SuccessModal';
import { MOCK_CLAIMS } from '../features/claims/Mockclaims';
import type { Claim, AnalysisItem } from '../features/claims/types';

const ClaimDetailsPage = () => {
  const { claimId } = useParams();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<Claim | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock AI Analysis results for the presentation
  const mockAnalysis: AnalysisItem[] = [
    { part: "Front Bumper", severity: "Moderate", confidence: 94.2 },
    { part: "Left Headlight", severity: "Critical", confidence: 99.1 },
    { part: "Hood Panel", severity: "Minor", confidence: 88.5 }
  ];

  const mockDocs = [
    { name: "Vehicle Registration (RC)", type: "PDF Document", url: "#" },
    { name: "Insurance Policy Copy", type: "PDF Document", url: "#" }
  ];

  useEffect(() => {
    const fetchClaimDetails = async () => {
      setLoading(true);
      
      // 1. Check local mock data first
      const local = MOCK_CLAIMS.find(c => c.id === claimId);
      if (local) {
        setClaim(local);
        setLoading(false);
        return;
      }

      // 2. Fallback to AWS API if not found locally
      try {
        const res = await fetch('https://yv98e2hfo6.execute-api.us-east-1.amazonaws.com/teststage/claims');
        const data = await res.json();
        
        // Match using the precise API labels
        const apiItem = data.find((c: any) => (c['Claim ID'] || c.claimId) === claimId);
        
        if (apiItem) {
          setClaim({
            id: apiItem['Claim ID'] || apiItem.claimId,
            name: apiItem['Customer Name'] || apiItem.customerName,
            vehicle: apiItem['Vehicle Name'] || apiItem.vehicleName,
            dateSubmitted: apiItem['Date Submitted'] || 'Recent',
            aiEstimate: Number(apiItem['Total Estimated Cost']) || 0,
            status: 'Pending'
          });
        }
      } catch (err) {
        console.error("API Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchClaimDetails();
  }, [claimId]);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-black text-slate-400 uppercase tracking-widest animate-pulse">Retrieving DeepScan™ Data...</p>
      </div>
    );
  }

  if (!claim) {
    return (
      <div className="p-20 text-center">
        <h2 className="text-2xl font-black text-red-600 mb-2 uppercase">Claim Not Found</h2>
        <p className="text-slate-500 mb-6">The reference ID {claimId} does not match any local or cloud records.</p>
        <button onClick={() => navigate('/admin/queue')} className="bg-slate-900 text-white px-8 py-3 rounded-lg font-black text-xs uppercase tracking-widest">Back to Queue</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Action Header */}
      <div className="flex justify-between items-center">
        <button onClick={() => navigate('/admin/queue')} className="group flex items-center gap-2 text-[10px] font-black text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-widest">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Queue
        </button>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-slate-100 text-slate-500 rounded font-black text-[10px] tracking-widest uppercase hover:bg-red-50 hover:text-red-600 transition-colors">Reject</button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-2 bg-blue-600 text-white rounded font-black text-[10px] tracking-widest uppercase shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
          >
            Approve Settlement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: AI Analysis */}
        <div className="col-span-12 lg:col-span-5">
           <DamageAnalysisCard 
             analysis={mockAnalysis} 
             totalEstimate={claim.aiEstimate} 
           />
        </div>

        {/* Right Column: Evidence & Documents */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          {/* Policyholder Card */}
          <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 border-b pb-2">Subject Info</h3>
            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Policyholder</p>
                <p className="font-bold text-slate-900">{claim.name}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Vehicle</p>
                <p className="font-bold text-slate-900">{claim.vehicle}</p>
              </div>
            </div>
          </div>

          {/* Document Section */}
          <DocumentViewer documents={mockDocs} />

          {/* Evidence Photos */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Evidence Gallery</h3>
            <EvidenceGallery images={['https://images.unsplash.com/photo-1597328290883-50c5787b7c7e?w=800']} />
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <SuccessModal 
        isOpen={isModalOpen} 
        onClose={() => navigate('/admin/queue')} 
        claimId={claim.id} 
      />
    </div>
  );
};

export default ClaimDetailsPage;