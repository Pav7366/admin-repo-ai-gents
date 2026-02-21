import React from 'react';

interface EvidenceGalleryProps {
  images: string[]; // Array of S3 image URLs or local paths
}

const EvidenceGallery: React.FC<EvidenceGalleryProps> = ({ images }) => {
  return (
    <div className="bg-white p-6 border border-slate-300 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">
          Uploaded Evidence
        </h3>
        <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">
          {images.length} FILES
        </span>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <div 
            key={index} 
            className="group relative aspect-square bg-slate-100 rounded-md overflow-hidden border border-slate-200 cursor-zoom-in hover:border-blue-400 transition-all"
          >
            <img 
              src={src} 
              alt={`Evidence ${index + 1}`} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            {/* Overlay for "View" or "Verify" status */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-white text-[10px] font-bold tracking-tighter">VIEW FULL RES</span>
            </div>
          </div>
        ))}
        
        {/* Placeholder for adding more (Simulation for Surveyor) */}
        <div className="aspect-square border-2 border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="text-[10px] font-bold">ADD PHOTO</span>
        </div>
      </div>
    </div>
  );
};

export default EvidenceGallery;