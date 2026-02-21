import React from 'react';
import Sidebar from './SideBar';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full bg-slate-50">
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Right Side Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <Header />
        
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#F8FAFC]">
          <div className="w-full">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
};

export default Layout;
