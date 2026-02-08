import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signOut
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from 'react-router-dom';
import logo from '../components/bitsoft.png';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false); // Added loading state
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true); // Start processing
    try {
      if (isRegister) {
        // 1. Create Auth User
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName });

        // 2. Create Firestore ID Card (The 3rd Element)
        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          fullName: displayName,
          email: email,
          authorizedApp: "cattle_cms", 
          role: "manager",
          createdAt: serverTimestamp()
        });
        
        navigate('/');
      } else {
        // 1. Firebase Auth Sign In
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Permission Verification
        const userDoc = await getDoc(doc(db, "users", user.uid));
        
        if (userDoc.exists() && userDoc.data().authorizedApp === "cattle_cms") {
          navigate('/');
        } else {
          // Failure: Log them out immediately
          await signOut(auth);
          alert("TERMINAL ACCESS DENIED: Account not authorized for Dairy Power CMS.");
        }
      }
    } catch (err) {
      // Friendly error mapping
      const errorMsg = err.code === 'auth/user-not-found' 
        ? "No terminal identity found for this email." 
        : err.message;
      alert(errorMsg);
    } finally {
      setLoading(false); // Stop processing
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative overflow-hidden bg-black font-sans">
      {/* Background & Overlays */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat grayscale opacity-50 scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=2070')" }}
      ></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>

      {/* Main Glass Card */}
      <div className="relative z-20 w-full max-w-md bg-white/[0.07] backdrop-blur-3xl border border-white/20 p-10 rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)]">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-green-500/10 blur-[80px] pointer-events-none" />

        <div className="flex flex-col items-center mb-10 relative z-10">
          <div className="mb-6">
            <img src={logo} alt="BitSoft" className="h-20 w-auto object-contain drop-shadow-2xl" />
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tighter text-white text-center leading-tight">
            Cattle <span className="text-green-400">Management</span> <br /> System
          </h1>
          <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.4em] mt-3">
            {loading ? 'Verifying Terminal Identity...' : (isRegister ? 'New Terminal Registration' : 'Terminal Access Phase 1')}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5 relative z-10">
          {isRegister && (
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">Full Name</label>
              <input 
                type="text" 
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={loading}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-green-500 text-white transition-all disabled:opacity-50" 
                placeholder="Manager Name" required 
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">System Identity</label>
            <input 
              type="email" 
              required 
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-green-500 text-white transition-all disabled:opacity-50" 
              placeholder="admin@bitsoft.com" 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-4">Security Pin</label>
            <input 
              type="password" 
              required 
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:border-green-500 text-white transition-all disabled:opacity-50" 
              placeholder="••••••••" 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-500 text-white font-black uppercase py-5 rounded-2xl transition-all shadow-xl shadow-green-900/40 tracking-[0.2em] text-[13px] mt-4 active:scale-[0.98] disabled:bg-gray-700 disabled:shadow-none"
          >
            {loading ? "Processing..." : (isRegister ? "Initialize Access" : "Login")}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          {!loading && (
            <button 
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-green-400 transition-colors"
            >
              {isRegister ? "Return to Login" : "New? Register Here"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
