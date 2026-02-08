import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { 
  MdDashboard, MdAddCircle, MdList, MdOutlineSell, 
  MdFileUpload, MdFileDownload, MdFilterList, MdSearch, MdHistory, MdMenu, MdClose, MdLogout 
} from "react-icons/md";
import logo from './bitsoft.png';

const Sidebar = ({ filters, setFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState("User");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const name = user.displayName || user.email.split('@')[0];
        setUserName(name);
      } else {
        setUserName("Guest");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const menuItems = [
    { path: '/', name: 'Dashboard', icon: <MdDashboard /> },
    { path: '/add-active', name: 'Register Cow', icon: <MdAddCircle /> },
    { path: '/active', name: 'Active Herd', icon: <MdList /> },
    { path: '/add-sold', name: 'Record Sale', icon: <MdOutlineSell /> },
    { path: '/sold', name: 'Sales Archive', icon: <MdHistory /> },
    { path: '/import', name: 'Import Data', icon: <MdFileUpload /> },
    { path: '/export', name: 'Export Data', icon: <MdFileDownload /> },
  ];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#022c22]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 z-50">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-8 w-auto object-contain" />
          <h1 className="text-xl font-black uppercase tracking-tighter text-white truncate max-w-[150px]">
            {userName}
          </h1>
        </Link>
        <button onClick={toggleSidebar} className="text-white p-2 bg-white/5 rounded-lg">
          {isOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>
      </div>

      <div className={`
        fixed lg:sticky top-0 left-0 h-screen w-72 bg-black/60 lg:bg-black/40 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col transition-transform duration-300 z-[60]
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Link to="/" className="flex items-center gap-3 mb-10 px-2 group">
          <img src={logo} alt="Logo" className="h-10 w-auto object-contain group-hover:scale-110 transition-transform" />
          <h1 className="text-xl font-black uppercase tracking-tighter text-white leading-none truncate">
            {userName}
          </h1>
        </Link>

        <nav className="flex-1 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-2xl transition-all text-sm font-bold uppercase tracking-widest ${
                  isActive ? 'bg-green-600 text-white shadow-lg shadow-green-900/40' : 'text-gray-500 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-red-500 font-black uppercase text-[10px] tracking-[0.2em] hover:bg-red-500/10 transition-all shadow-lg active:scale-95"
          >
            <MdLogout size={18} /> Sign Out Session
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
