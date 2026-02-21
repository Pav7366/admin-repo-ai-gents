import React from 'react';

const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-300 flex items-center justify-between px-6 shadow-sm">
      {/* Left Side: Text Branding */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col border-l-4 border-blue-600 pl-3">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter leading-none">
            AI GENTS
          </span>
          <h2 className="text-lg font-black text-red-800 leading-tight">
            <span className="text-blue-600">'26</span>
          </h2>
        </div>
      </div>

      {/* Right Side: Admin Profile */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-bold text-slate-900 leading-none">Surveyor_name</p>
          <p className="text-[10px] text-slate-500 mt-1 uppercase font-semibold">Lead Surveyor</p>
        </div>
        <div className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold border-2 border-slate-100 shadow-sm">
          SN
        </div>
      </div>
    </header>
  );
};

export default Header;