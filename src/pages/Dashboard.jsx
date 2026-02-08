
import React from 'react';
import { MdPets, MdAttachMoney, MdWaterDrop, MdTrendingUp } from "react-icons/md";

const Dashboard = () => {
  return (
    <div className="p-8 text-white">
      <div className="mb-10">
        <h1 className="text-5xl font-black uppercase tracking-tighter">System Overview</h1>
        <p className="text-green-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Real-time Farm Analytics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Active Herd" value="--" icon={<MdPets />} color="bg-blue-500" />
        <StatCard title="Total Sales" value="--" icon={<MdAttachMoney />} color="bg-green-500" />
        <StatCard title="Avg Milk/Day" value="--" icon={<MdWaterDrop />} color="bg-blue-400" />
        <StatCard title="Efficiency" value="--" icon={<MdTrendingUp />} color="bg-purple-500" />
      </div>

      <div className="mt-10 bg-white/5 border border-white/10 rounded-[3rem] p-20 text-center backdrop-blur-md">
        <h2 className="text-2xl font-black uppercase tracking-widest text-white/20">Dashboard Visuals Loading...</h2>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-black/20 border border-white/10 p-8 rounded-[2rem] backdrop-blur-md shadow-xl">
    <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center mb-6 text-white text-2xl`}>
      {icon}
    </div>
    <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">{title}</p>
    <h3 className="text-3xl font-black text-white">{value}</h3>
  </div>
);

export default Dashboard;
