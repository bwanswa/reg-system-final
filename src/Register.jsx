import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './firebase'; // Import auth from your config
import { createUserWithEmailAndPassword } from "firebase/auth";
import { MdOutlineAgriculture, MdLockOutline, MdPersonOutline, MdEmail, MdVisibility, MdVisibilityOff, MdArrowBack } from "react-icons/md";

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Success! Send them to the dashboard
      navigate('/dashboard');
    } catch (err) {
      setError(err.message.replace('Firebase:', ''));
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden font-sans bg-green-950">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=2070&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[3px]"></div>
      </div>

      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="bg-black/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl max-w-md w-full">
          
          <button onClick={() => navigate('/login')} className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors mb-6 text-xs uppercase tracking-widest font-bold">
            <MdArrowBack size={18} /> Back to Login
          </button>

          <div className="text-center mb-6">
            <h2 className="text-white font-black text-3xl tracking-tighter uppercase">Join <span className="text-green-400">CMS</span></h2>
            <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] mt-1 font-bold">Register your dairy farm profile</p>
          </div>

          {error && <p className="text-red-400 text-xs text-center mb-4 bg-red-900/20 p-2 rounded-lg border border-red-500/50">{error}</p>}

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <MdEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400" size={20} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-green-500 transition-all text-sm font-medium" 
              />
            </div>

            <div className="relative">
              <MdLockOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400" size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Set Secure Pin (6+ chars)"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-12 text-white placeholder:text-gray-500 focus:outline-none focus:border-green-500 transition-all text-sm font-medium"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
              </button>
            </div>

            <button 
              type="submit"
              className="w-full bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-2xl uppercase tracking-widest text-xs transition-all shadow-xl shadow-green-900/40 mt-4 cursor-pointer"
            >
              Create Farm Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
