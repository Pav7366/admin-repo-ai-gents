import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Camera, FileText, Loader2 } from 'lucide-react';
import ImageUploadBox from '../components/ImageUploadBox';
import { getPresignedUrl, uploadFileToS3 } from '../services/uploadService';

const CaptureIncident: React.FC = () => {
  const navigate = useNavigate();
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<{ [key: string]: string | null }>({
    front: null,
    back: null,
    side: null,
  });
  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    front: null,
    back: null,
    side: null,
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageCapture = (view: string, imageSrc: string, file: File | null) => {
    setImages(prev => ({ ...prev, [view]: imageSrc || null }));
    setFiles(prev => ({ ...prev, [view]: file }));
  };

  const canAnalyze = images.front && images.back && images.side && description.trim().length > 0;

  const handleAnalyze = async () => {
    if (!canAnalyze) return;

    setUploading(true);
    setError(null);

    try {
      const claimId = `CLAIM_${Date.now()}`;
      const s3Keys: string[] = [];

      const entries = Object.entries(files).filter(
        (entry): entry is [string, File] => entry[1] !== null
      );

      for (const [_view, file] of entries) {
        const { uploadUrl, key } = await getPresignedUrl(file.name, file.type, claimId);
        await uploadFileToS3(file, uploadUrl);
        s3Keys.push(key);
      }

      console.log('─── UPLOAD COMPLETE ───');
      console.log('Claim ID:', claimId);
      console.log('S3 Keys:', s3Keys);
      console.log('Description:', description);
      console.log('───────────────────────');

      // UPDATE: Added 'description' to the state payload so the next page can use it
      navigate('/processing', { state: { claimId, s3Keys, description } });

    } catch (err) {
      console.error('Upload failed:', err);
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-gray-50 h-[100dvh] flex flex-col relative shadow-2xl overflow-hidden">

        <div className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-20">
          <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-800">Upload Evidence</h1>
            <p className="text-xs text-gray-500">Step 2 of 4</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide pb-40">
          <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full w-1/2"></div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={18} className="text-blue-600" />
              <label className="text-sm font-bold text-gray-800">What happened?</label>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. I was rear-ended at a traffic signal..."
              className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
              rows={4}
            />
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Camera size={18} className="text-blue-600" />
              Photos (All 3 required)
            </h3>

            <div className="space-y-4">
              <ImageUploadBox
                label="Front View"
                image={images.front}
                onCapture={(img, file) => handleImageCapture('front', img, file)}
              />
              <ImageUploadBox
                label="Back View (Compulsory)"
                image={images.back}
                onCapture={(img, file) => handleImageCapture('back', img, file)}
              />
              <ImageUploadBox
                label="Side View (Compulsory)"
                image={images.side}
                onCapture={(img, file) => handleImageCapture('side', img, file)}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-xl">
              {error}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full bg-white p-5 border-t border-gray-100 z-30">
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze || uploading}
            className={`
              w-full p-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all
              ${canAnalyze && !uploading
                ? 'bg-green-600 text-white shadow-lg shadow-green-600/30 hover:bg-green-700 active:scale-[0.98]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {uploading ? (
              <>
                <Loader2 size={24} className="animate-spin" />
                Uploading Evidence...
              </>
            ) : (
              <>
                Add Photo & Description
                <ChevronRight size={24} />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default CaptureIncident;