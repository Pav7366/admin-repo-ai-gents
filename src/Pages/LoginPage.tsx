import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
if (username.trim() && password.trim()) {
 
navigate('/admin/queue'); 
  } else {
    alert("Please enter valid surveyor credentials.");
  }
    }
  


  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F0F4F8]">
      <div className="w-full max-w-md bg-white border border-slate-300 shadow-xl rounded-sm overflow-hidden">
        {/* Orange Header from Wireframe */}
        <div className="bg-blue-600 py-6 text-center">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Login</h1>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Username</label>
            <input
              type="text"
              className="w-full p-3 bg-[#FEF3C7] border border-orange-200 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all"
              placeholder="Enter admin ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Password</label>
            <input
              type="password"
              className="w-full p-3 bg-[#FEF3C7] border border-orange-200 rounded focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-slate-800 text-white font-black uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg active:bg-blue-700"
          >
            Authenticate

          </button>
          
          <div className="text-center pt-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              For demo purposes, enter any username and password to proceed.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;