import React from 'react';

interface Document {
  name: string;
  type: string;
  url: string;
}

const DocumentViewer: React.FC<{ documents: Document[] }> = ({ documents }) => {
  return (
    <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 border-b pb-2">Verified Documentation</h3>
      <div className="space-y-3">
        {documents.map((doc, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded shadow-sm group-hover:text-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{doc.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase">{doc.type}</p>
              </div>
            </div>
            <a 
              href={doc.url} 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-1.5 bg-white border border-slate-200 text-[10px] font-black uppercase tracking-widest rounded hover:bg-slate-900 hover:text-white transition-all"
            >
              View
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocumentViewer;