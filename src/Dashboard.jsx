import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from './firebase'; // Ensure your firebase.js exports 'db'
import { 
  collection, addDoc, onSnapshot, query, where, Timestamp 
} from "firebase/firestore";
import { 
  MdOutlineAgriculture, MdLogout, MdPeople, MdAttachMoney, 
  MdClose, MdInfoOutline, MdSearch, MdAddCircleOutline, MdSave 
} from "react-icons/md";

const Dashboard = () => {
  const [view, setView] = useState('active'); 
  const [selectedCow, setSelectedCow] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [herdData, setHerdData] = useState([]);
  const navigate = useNavigate();

  // 22-Field Initial State
  const [formData, setFormData] = useState({
    sNo: '', name: '', farmLocation: '', category: '',
    isMilkingCow: 'No', isMilkingCalve: 'No', calvingDOB: '',
    milkQty: '', isPregnant: 'No', doc: '', edd: '',
    procurementDate: '', procurementMarket: '', procuredAmount: '',
    dob: '', mother: '', father: '', currentAge: '',
    birthCount: '', sicknessHistory: '', treatment: '', status: 'Active'
  });

  // 1. Retrieve Data from Firestore in Real-time
  useEffect(() => {
    setLoading(true);
    const q = query(collection(db, "cattle"));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const cattleArray = [];
      querySnapshot.forEach((doc) => {
        cattleArray.push({ id: doc.id, ...doc.data() });
      });
      setHerdData(cattleArray);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Filter data based on view
  const currentData = herdData.filter(cow => 
    view === 'active' ? cow.status === 'Active' : cow.status === 'Sold'
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 2. Insert Data into Firestore
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "cattle"), {
        ...formData,
        createdAt: Timestamp.now()
      });
      setIsModalOpen(false);
      setFormData({
        sNo: '', name: '', farmLocation: '', category: '',
        isMilkingCow: 'No', isMilkingCalve: 'No', calvingDOB: '',
        milkQty: '', isPregnant: 'No', doc: '', edd: '',
        procurementDate: '', procurementMarket: '', procuredAmount: '',
        dob: '', mother: '', father: '', currentAge: '',
        birthCount: '', sicknessHistory: '', treatment: '', status: 'Active'
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error saving to database.");
    }
  };

  return (
    <div className="flex h-screen bg-[#022c22] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-black/30 backdrop-blur-xl border-r border-white/10 flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-green-600 p-2 rounded-xl shadow-lg shadow-green-900/40"><MdOutlineAgriculture size={24} /></div>
          <span className="font-black text-xl tracking-tighter uppercase italic">Dairy<span className="text-green-400 not-italic">Power</span></span>
        </div>
        
        <nav className="flex-1 space-y-2">
          <button onClick={() => setIsModalOpen(true)} className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-green-400 border border-green-500/30 transition-all mb-6 group">
            <MdAddCircleOutline size={24} className="group-hover:rotate-90 transition-transform duration-300" /> 
            <span className="text-xs font-black uppercase tracking-[0.15em]">Add Active Herd</span>
          </button>

          <div className="h-px bg-white/5 mx-2 my-4" />

          <button onClick={() => setView('active')} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${view === 'active' ? 'bg-green-600 shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>
            <MdPeople size={22} /> <span className="text-sm font-bold uppercase tracking-widest">Active Herd</span>
          </button>
          <button onClick={() => setView('sold')} className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all ${view === 'sold' ? 'bg-green-600 shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>
            <MdAttachMoney size={22} /> <span className="text-sm font-bold uppercase tracking-widest">Sold Cows</span>
          </button>
        </nav>

        <button onClick={() => navigate('/login')} className="mt-auto flex items-center gap-3 px-4 py-3 text-red-400/70 hover:text-red-400 font-bold uppercase text-[10px] tracking-widest transition-all">
          <MdLogout size={20} /> Terminate Session
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="p-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter">{view === 'active' ? 'Herd Registry' : 'Sales Archive'}</h1>
            <p className="text-green-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Real-time Cloud Sync</p>
          </div>
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3 text-gray-400">
            <MdSearch size={20} />
            <input type="text" placeholder="Search Tag..." className="bg-transparent outline-none text-xs font-bold" />
          </div>
        </header>

        {/* Table Section */}
        <div className="flex-1 overflow-auto px-8 pb-8">
          <div className="bg-black/20 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-white/5 text-[10px] uppercase tracking-widest text-gray-400 font-black">
                  <tr>
                    <th className="p-5">S/No</th>
                    <th className="p-5">Name</th>
                    <th className="p-5">{view === 'active' ? 'Location' : 'Market'}</th>
                    <th className="p-5">{view === 'active' ? 'Yield' : 'Sell Amount'}</th>
                    <th className="p-5 sticky right-0 bg-emerald-950">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    <tr><td colSpan="5" className="p-10 text-center text-gray-500 uppercase text-xs tracking-[0.3em]">Downloading from Cloud...</td></tr>
                  ) : currentData.map((cow) => (
                    <tr key={cow.id} className="hover:bg-white/5 transition-all">
                      <td className="p-5 font-mono text-green-500 text-xs">{cow.sNo}</td>
                      <td className="p-5 font-black uppercase text-sm">{cow.name}</td>
                      <td className="p-5 text-gray-400 text-xs font-bold uppercase">{view === 'active' ? cow.farmLocation : cow.procurementMarket}</td>
                      <td className={`p-5 font-black ${view === 'active' ? 'text-blue-400' : 'text-yellow-400'}`}>
                        {view === 'active' ? cow.milkQty : cow.procuredAmount}
                      </td>
                      <td className="p-5 text-right sticky right-0 bg-emerald-950/80 backdrop-blur-md">
                        <button onClick={() => setSelectedCow(cow)} className="bg-white/5 hover:bg-green-600 p-2.5 rounded-xl transition-all">
                          <MdInfoOutline size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ADD MODAL */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <div className="bg-emerald-950 border border-white/10 w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-slide-in">
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="text-2xl font-black uppercase tracking-tight">Register New Cattle</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-red-500/20 rounded-full text-gray-400 hover:text-red-500 transition-all"><MdClose size={28} /></button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 22 Form Inputs based on your exact requirement */}
                <InputField label="S/No (Tag)" name="sNo" value={formData.sNo} onChange={handleInputChange} required />
                <InputField label="Name" name="name" value={formData.name} onChange={handleInputChange} required />
                <InputField label="Farm Location" name="farmLocation" value={formData.farmLocation} onChange={handleInputChange} />
                <InputField label="Category" name="category" value={formData.category} onChange={handleInputChange} />
                <InputField label="Current Age" name="currentAge" value={formData.currentAge} onChange={handleInputChange} />
                <SelectField label="Milking Cow?" name="isMilkingCow" value={formData.isMilkingCow} onChange={handleInputChange} options={["Yes", "No"]} />
                <SelectField label="Milking Calve?" name="isMilkingCalve" value={formData.isMilkingCalve} onChange={handleInputChange} options={["Yes", "No"]} />
                <InputField label="Milk Qty (Daily)" name="milkQty" value={formData.milkQty} onChange={handleInputChange} />
                <InputField label="Calving D.O.B" name="calvingDOB" value={formData.calvingDOB} onChange={handleInputChange} type="date" />
                <SelectField label="Is Pregnant?" name="isPregnant" value={formData.isPregnant} onChange={handleInputChange} options={["Yes", "No"]} />
                <InputField label="D.O.C (Conceiving)" name="doc" value={formData.doc} onChange={handleInputChange} type="date" />
                <InputField label="E.D.D (Delivery)" name="edd" value={formData.edd} onChange={handleInputChange} type="date" />
                <InputField label="Procurement Date" name="procurementDate" value={formData.procurementDate} onChange={handleInputChange} type="date" />
                <InputField label="Location/Market" name="procurementMarket" value={formData.procurementMarket} onChange={handleInputChange} />
                <InputField label="Procured Amount" name="procuredAmount" value={formData.procuredAmount} onChange={handleInputChange} />
                <InputField label="Birth D.O.B" name="dob" value={formData.dob} onChange={handleInputChange} type="date" />
                <InputField label="Mother" name="mother" value={formData.mother} onChange={handleInputChange} />
                <InputField label="Father" name="father" value={formData.father} onChange={handleInputChange} />
                <InputField label="No. of Births" name="birthCount" value={formData.birthCount} onChange={handleInputChange} type="number" />
                <textarea name="sicknessHistory" value={formData.sicknessHistory} onChange={handleInputChange} placeholder="Sickness History" className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm" />
                <textarea name="treatment" value={formData.treatment} onChange={handleInputChange} placeholder="Treatment Details" className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm" />
                
                <div className="md:col-span-3 pt-6 flex justify-end gap-4">
                  <button type="submit" className="px-10 py-4 bg-green-600 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-green-900/40 hover:bg-green-500 transition-all flex items-center gap-2">
                    <MdSave size={18} /> Save Cattle Profile
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* INFO MODAL */}
        {selectedCow && (
          <div className="fixed inset-0 z-[110] flex justify-end bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-2xl bg-emerald-950 h-full shadow-2xl p-10 overflow-y-auto border-l border-white/10 animate-slide-in">
              <div className="flex justify-between items-start mb-10 text-white">
                <div>
                  <h2 className="text-5xl font-black uppercase tracking-tighter leading-none">{selectedCow.name}</h2>
                  <p className="text-green-500 font-bold tracking-[0.3em] uppercase text-xs mt-2">Tag: {selectedCow.sNo}</p>
                </div>
                <button onClick={() => setSelectedCow(null)} className="p-3 bg-white/5 rounded-2xl"><MdClose size={28} /></button>
              </div>

              <div className="grid grid-cols-2 gap-8 text-white">
                <DataBlock title="Production" items={[{l:"Milking Cow", v:selectedCow.isMilkingCow}, {l:"Daily Yield", v:selectedCow.milkQty}, {l:"Births", v:selectedCow.birthCount}]} />
                <DataBlock title="Reproduction" items={[{l:"Pregnant", v:selectedCow.isPregnant}, {l:"DOC", v:selectedCow.doc}, {l:"EDD", v:selectedCow.edd}]} color="text-yellow-500" />
                <DataBlock title="Lineage" items={[{l:"Mother", v:selectedCow.mother}, {l:"Father", v:selectedCow.father}, {l:"Age", v:selectedCow.currentAge}]} />
                <DataBlock title="Origin" items={[{l:"Procured Date", v:selectedCow.procurementDate}, {l:"Market", v:selectedCow.procurementMarket}, {l:"Amount", v:selectedCow.procuredAmount}]} />
                <div className="col-span-2 p-6 bg-white/5 rounded-[2rem] border border-white/10">
                  <h3 className="text-[10px] font-black uppercase text-red-400 mb-2 tracking-widest">Health History</h3>
                  <p className="text-sm font-bold">{selectedCow.sicknessHistory || "No History Recorded"}</p>
                  <p className="text-xs text-gray-500 mt-1 italic">{selectedCow.treatment}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Reusable Components
const InputField = ({ label, type="text", ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest pl-2">{label}</label>
    <input type={type} {...props} className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-green-400 transition-all text-white" />
  </div>
);

const SelectField = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest pl-2">{label}</label>
    <select {...props} className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm outline-none focus:border-green-400 transition-all text-white appearance-none">
      {options.map(opt => <option key={opt} value={opt} className="bg-emerald-950">{opt}</option>)}
    </select>
  </div>
);

const DataBlock = ({ title, items, color="text-white" }) => (
  <div className="space-y-4">
    <h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest border-b border-white/5 pb-2">{title}</h3>
    {items.map((i, idx) => (
      <div key={idx}><p className="text-[10px] font-bold text-gray-500 uppercase">{i.l}</p><p className={`text-sm font-bold ${color}`}>{i.v || 'N/A'}</p></div>
    ))}
  </div>
);

export default Dashboard;
