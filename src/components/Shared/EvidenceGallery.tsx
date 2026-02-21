import React, { useState } from 'react';

interface EvidenceGalleryProps {
  images?: string[]; // Array of S3 image URLs passed from the parent component
}

const EvidenceGallery: React.FC<EvidenceGalleryProps> = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Evidence Gallery</h3>
        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">
          {images.length} Files Uploaded
        </span>
      </div>

      <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
        {/* Empty state handling */}
        {images.length === 0 ? (
          <div className="flex items-center justify-center p-8 text-slate-400 text-sm font-medium border-2 border-dashed border-slate-100 rounded-xl">
            No evidence images uploaded yet.
          </div>
        ) : (
          <div className="flex flex-wrap gap-4">
            {/* Mapping through the S3 images array */}
            {images.map((src, index) => (
              <div
                key={index}
                className="relative cursor-zoom-in w-32 h-32 rounded-xl overflow-hidden border-2 border-transparent hover:border-blue-500 transition-all group shadow-sm bg-slate-50"
                onClick={() => setSelectedImage(src)}
              >
                <img
                  src={src}
                  alt={`Damage Evidence ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white/90 px-2 py-1 rounded text-[8px] font-black uppercase shadow-sm">Inspect</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Large View Overlay */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-slate-900/95 backdrop-blur-xl p-8 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <div className="absolute top-0 w-full p-6 flex justify-end">
            <button
              className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              onClick={() => setSelectedImage(null)}
            >
              <span className="text-[10px] font-black uppercase tracking-widest">Close Image</span>
              <div className="p-2 border border-white/20 rounded-lg group-hover:border-white/50">✕</div>
            </button>
          </div>
          <img
            src={selectedImage}
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain animate-in zoom-in-95 duration-300 ring-1 ring-white/10"
            alt="Large Inspection View"
          />
        </div>
      )}
    </div>
  );
};

export default EvidenceGallery;