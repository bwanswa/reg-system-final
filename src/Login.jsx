import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdOutlineAgriculture, MdLockOutline, MdEmail, MdPersonOutline } from "react-icons/md";

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, we bypass auth logic to let you access the dashboard
    // In the next step, we can link this to Firebase Auth
    if (email && password) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#022c22] flex items-center justify-center p-6 font-sans text-white">
      <div className="w-full max-w-md bg-black/20 backdrop-blur-xl border border-white/10 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
        
        {/* Decorative Background Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-green-600/20 blur-[100px] pointer-events-none" />

        <div className="flex flex-col items-center mb-10 relative z-10">
          <div className="bg-green-600 p-4 rounded-2xl mb-4 shadow-lg shadow-green-900/40">
            <MdOutlineAgriculture size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">
            Dairy<span className="text-green-400">Power</span>
          </h1>
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">
            {isRegistering ? "Create New Account" : "Central Management System"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {isRegistering && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-4 duration-300">
              <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">Full Name</label>
              <div className="relative">
                <MdPersonOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  required 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-green-500 transition-all text-sm" 
                  placeholder="John Doe" 
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">Email Address</label>
            <div className="relative">
              <MdEmail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-green-500 transition-all text-sm" 
                placeholder="admin@farm.com" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">Access Key</label>
            <div className="relative">
              <MdLockOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 outline-none focus:border-green-500 transition-all text-sm" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-black uppercase py-5 rounded-2xl transition-all shadow-xl shadow-green-900/20 tracking-widest text-[11px] mt-4">
            {isRegistering ? "Register Account" : "Initialize Access"}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-green-400 transition-colors"
          >
            {isRegistering ? "Already have an account? Login" : "Need access? Register here"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
