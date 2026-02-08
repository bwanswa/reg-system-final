import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdOutlineAgriculture, MdChevronRight } from "react-icons/md";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    // 'h-screen' and 'overflow-hidden' prevent scrolling
    <div className="relative h-screen w-full overflow-hidden font-sans bg-green-950">
      
      {/* Background Image - Friesian Cow */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?q=80&w=2070&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-brightness-90"></div>
      </div>

      {/* Top Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-green-600 p-2 rounded-lg text-white shadow-xl">
            <MdOutlineAgriculture size={20} />
          </div>
          <span className="text-white font-black text-lg tracking-tighter uppercase">CMS <span className="text-green-400 font-light italic text-xs">FARM</span></span>
        </div>
        <button 
          onClick={() => navigate('/login')}
          className="bg-white/10 backdrop-blur-xl border border-white/20 text-white px-6 py-2 rounded-full font-bold hover:bg-white/30 transition-all text-[10px] uppercase tracking-widest cursor-pointer"
        >
          Staff Login
        </button>
      </nav>

      {/* Main Hero - Centered and scaled to fit the screen */}
      <main className="relative z-10 flex h-[calc(100vh-80px)] items-center justify-center px-6">
        <div className="bg-black/30 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl max-w-3xl w-full text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.85] tracking-tighter mb-4 uppercase drop-shadow-2xl">
            Pure <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-200">Dairy</span> Power
          </h1>
          
          <p className="text-white text-sm md:text-lg font-bold max-w-xl mx-auto mb-8 leading-relaxed">
            Advanced management for your Friesian herd. Track milk production, health cycles, and bovine nutrition in real-time.
          </p>

          <div className="flex justify-center">
            <button 
              onClick={() => navigate('/login')}
              className="group flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-2xl shadow-green-900/50 cursor-pointer"
            >
              Launch System <MdChevronRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
