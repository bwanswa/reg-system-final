import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { MdInfoOutline, MdClose, MdWaterDrop, MdEvent, MdHealthAndSafety, MdAttachMoney } from "react-icons/md";

const ActiveHerd = ({ globalFilters = {} }) => {
  const [herd, setHerd] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCow, setSelectedCow] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "cattle"), 
      where("status", "==", "Active"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setHerd(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredHerd = herd.filter(cow => {
    const matchName = !globalFilters.name || cow.name?.toLowerCase().includes(globalFilters.name.toLowerCase());
    const matchPreg = !globalFilters.pregnant || cow.isPregnant === globalFilters.pregnant;
    return matchName && matchPreg;
  });

  return (
    <div className="p-8 text-white relative min-h-screen">
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-10">Your Herd</h1>
      
      <div className="bg-black/20 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/5 text-[10px] uppercase text-gray-500 font-black tracking-widest">
            <tr>
              <th className="p-8">Tag</th>
              <th className="p-8">Name</th>
              <th className="p-8 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="3" className="p-20 text-center animate-pulse uppercase text-[10px] font-black tracking-widest text-gray-600">Syncing...</td></tr>
            ) : filteredHerd.map(cow => (
              <tr key={cow.id} className="border-t border-white/5 hover:bg-white/5 transition-all">
                <td className="p-8 text-green-500 font-mono text-sm">{cow.sNo}</td>
                <td className="p-8 font-black uppercase text-sm">{cow.name}</td>
                <td className="p-8 text-right">
                  <button onClick={() => setSelectedCow(cow)} className="bg-green-600 p-3 rounded-2xl hover:bg-green-500 shadow-lg transition-all">
                    <MdInfoOutline size={22}/>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Full Info Detail Panel */}
      {selectedCow && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedCow(null)}></div>
          <div className="relative w-full max-w-xl bg-[#022c22] border-l border-white/10 h-full shadow-2xl overflow-y-auto p-10 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-10">
              <span className="bg-green-500/10 text-green-500 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-500/20">Private Asset</span>
              <button onClick={() => setSelectedCow(null)} className="p-2 bg-white/5 rounded-full hover:bg-red-500/20 text-gray-400 hover:text-red-500 transition-all"><MdClose size={24}/></button>
            </div>

            <h2 className="text-5xl font-black uppercase tracking-tighter mb-2">{selectedCow.name}</h2>
            <p className="text-gray-500 font-mono text-sm mb-10 tracking-widest">TAG: {selectedCow.sNo}</p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <InfoBox label="Category" value={selectedCow.category} />
              <InfoBox label="Location" value={selectedCow.farmLocation} />
              <InfoBox label="Age" value={selectedCow.currentAge} />
              <InfoBox label="Daily Milk" value={selectedCow.milkQty} icon={<MdWaterDrop className="text-blue-400"/>} />
            </div>

            <SectionTitle title="Reproduction & Production" />
            <div className="grid grid-cols-2 gap-4 mb-10">
              <InfoBox label="Pregnant" value={selectedCow.isPregnant} />
              <InfoBox label="Conceiving (DOC)" value={selectedCow.doc} icon={<MdEvent/>} />
              <InfoBox label="Expected (EDD)" value={selectedCow.edd} icon={<MdEvent/>} />
              <InfoBox label="Birth Count" value={selectedCow.birthCount} />
              <InfoBox label="Last Calving" value={selectedCow.calvingDOB} />
              <InfoBox label="Milking Cow" value={selectedCow.isMilkingCow} />
            </div>

            <SectionTitle title="Health & Treatment" />
            <div className="space-y-4 mb-10">
              <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                <p className="text-[9px] font-black uppercase text-gray-500 mb-2">History</p>
                <p className="text-sm">{selectedCow.sicknessHistory || "Clean Record"}</p>
              </div>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                <p className="text-[9px] font-black uppercase text-gray-500 mb-2">Recent Treatment</p>
                <p className="text-sm text-blue-300">{selectedCow.treatment || "No active treatment"}</p>
              </div>
            </div>

            <SectionTitle title="Lineage & Origin" />
            <div className="grid grid-cols-2 gap-4 mb-10">
              <InfoBox label="Mother" value={selectedCow.mother} />
              <InfoBox label="Father" value={selectedCow.father} />
              <InfoBox label="Purchase Date" value={selectedCow.procurementDate} />
              <InfoBox label="Valuation" value={selectedCow.procuredAmount} icon={<MdAttachMoney className="text-green-500"/>} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SectionTitle = ({ title }) => (
  <h3 className="text-[10px] font-black uppercase text-green-500 tracking-[0.3em] mb-4 border-b border-white/5 pb-2">{title}</h3>
);

const InfoBox = ({ label, value, icon }) => (
  <div className="bg-white/5 p-4 rounded-2xl border border-white/5 flex items-center gap-3">
    {icon && <div className="text-lg">{icon}</div>}
    <div>
      <p className="text-[9px] font-black uppercase text-gray-500 tracking-widest">{label}</p>
      <p className="text-xs font-bold uppercase text-white">{value || "---"}</p>
    </div>
  </div>
);

export default ActiveHerd;
