import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation(); // Used to highlight the active link

  const menuItems = [
    { name: 'DASHBOARD', path: '/admin/dashboard' },
    { name: 'CLAIMS QUEUE', path: '/admin/queue' },
    { name: 'Approved History', path: '/admin/history' },
    {name:'Logout', path:'/admin/logout'}
    
  ];

  return (
    <aside className="w-64 bg-slate-50 border-r border-slate-300 flex flex-col h-full">
      <div className="p-6 border-b border-slate-300 font-black text-xl text-slate-800 tracking-tight">
      <span className="text-blue-600">Admin</span>
      </div>
      
      <nav className="flex-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            //Link is used instead of <a> tag to navigate between pages without refreshing the website.
            <Link
              key={item.name}
              to={item.path}
              className={`block p-4 border-b border-slate-200 font-bold text-sm transition-all
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-inner' 
                  : 'text-slate-600 hover:bg-slate-100'}`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 bg-slate-100 text-[9px] font-bold text-slate-500 uppercase tracking-widest text-center">
        Version 0.0.1
      </div>
    </aside>
  );
};

export default Sidebar;