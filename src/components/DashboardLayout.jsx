import React from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  MdOutlineAgriculture, MdLogout, MdPeople, MdAttachMoney, 
  MdAddCircleOutline, MdFileUpload, MdDownload 
} from "react-icons/md";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const NavItem = ({ to, icon, label }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${
          isActive 
          ? 'bg-green-600 shadow-lg shadow-green-900/40 text-white' 
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
        }`}
      >
        {React.cloneElement(icon, { size: 22 })}
        <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
      </Link>
    );
  };

  return (
    <div className="flex h-screen bg-[#022c22] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-black/30 backdrop-blur-xl border-r border-white/10 flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-900/40">
            <MdOutlineAgriculture size={24} />
          </div>
          <span className="font-black text-xl tracking-tighter uppercase italic">
            Dairy<span className="text-green-400 not-italic">Power</span>
          </span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {/* Action Link: Add Active Herd */}
          <Link 
            to="/add-active" 
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/30 transition-all mb-6 group"
          >
            <MdAddCircleOutline size={24} className="group-hover:rotate-90 transition-transform duration-300" /> 
            <span className="text-xs font-black uppercase tracking-widest">Add Active Herd</span>
          </Link>

          <div className="h-px bg-white/5 mx-2 my-4" />

          {/* Navigation Links */}
          <NavItem to="/" icon={<MdPeople />} label="Active Herd" />
          <NavItem to="/sold" icon={<MdAttachMoney />} label="Sold Cows" />
          <NavItem to="/add-sold" icon={<MdAddCircleOutline />} label="Add Sold Cow" />
          <NavItem to="/import" icon={<MdFileUpload />} label="Import Data" />
          <NavItem to="/export" icon={<MdDownload />} label="Export Data" />
        </nav>

        {/* Logout */}
        <button 
          onClick={() => navigate('/login')} 
          className="mt-auto flex items-center gap-3 px-4 py-3 text-red-400/70 hover:text-red-400 font-bold uppercase text-[10px] tracking-widest transition-all cursor-pointer"
        >
          <MdLogout size={20} /> Terminate Session
        </button>
      </aside>

      {/* Main Content Area: This is where the pages will render */}
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-transparent to-black/20">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
