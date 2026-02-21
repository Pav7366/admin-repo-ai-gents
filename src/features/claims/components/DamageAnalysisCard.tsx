import React from 'react';
import { formatCurrency } from '../../../Utils/formatters';

interface AnalysisItem {
  part: string;
  severity: 'Critical' | 'Moderate' | 'Minor';
  confidence: number;
}

interface DamageAnalysisCardProps {
  analysis: AnalysisItem[];
  totalEstimate: number;
}

const DamageAnalysisCard: React.FC<DamageAnalysisCardProps> = ({ analysis, totalEstimate }) => {
  return (
    <div className="bg-[#67665a35] text-slate-800 p-6 rounded-xl shadow-2xl border border-slate-800">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
        <h2 className="text-blue-400 font-black text-[10px] tracking-[0.3em] uppercase">AI Analysis</h2>
      </div>

      <div className="space-y-5">
        {analysis.map((item, i) => (
          <div key={i} className="group border-l-2 border-slate-700 pl-4 hover:border-blue-500 transition-colors">
            <div className="flex justify-between items-start">
              <span className="font-bold text-base">{item.part}</span>
              <span className={`text-[8px] px-2 py-0.5 rounded font-black tracking-widest uppercase ${
                item.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 
                item.severity === 'Moderate' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50' : 
                'bg-green-500/20 text-green-400 border border-green-500/50'
              }`}>
                {item.severity}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${item.confidence}%` }}></div>
              </div>
              <span className="text-[10px] font-mono text-slate-500">{item.confidence}%</span>
            </div>
          </div>
        ))}

        <div className="mt-8 pt-6 border-t border-slate-800">
          <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">Recommended Payout</p>
          <h3 className="text-3xl font-black text-white tracking-tight">
            {formatCurrency(totalEstimate)}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default DamageAnalysisCard;