import React, { useState } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { useNavigate } from 'react-router-dom';
import { MdOutlineSell, MdArrowBack } from "react-icons/md";

const AddSoldCow = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    sNo: '', name: '', soldTo: '', contact: '',
    soldAmount: '', weightAtSale: '', saleDate: '',
    reason: '', status: 'Sold'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert("Please log in.");

    try {
      await addDoc(collection(db, "cattle"), {
        ...formData,
        userId: user.uid,
        createdAt: Timestamp.now()
      });
      alert("Sale Recorded Successfully!");
      navigate('/sold');
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const inputClass = "bg-white/5 p-4 rounded-xl border border-white/10 text-white outline-none focus:border-green-500 transition-all placeholder:text-gray-600 text-sm";
  const labelClass = "text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1 ml-2 block";

  return (
    <div className="p-8 max-w-5xl mx-auto text-white">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 uppercase text-[10px] font-black tracking-widest transition-all">
        <MdArrowBack /> Cancel & Return
      </button>

      <div className="mb-10">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Record Cow Sale</h1>
        <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Archive Asset • Exit Registry</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 bg-black/20 p-10 rounded-[3rem] border border-white/10 backdrop-blur-md shadow-2xl">
        
        <div className="md:col-span-2 border-b border-white/5 pb-2 mb-2">
          <h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Asset Identification</h3>
        </div>

        <div>
          <label className={labelClass}>Tag ID (S/No)</label>
          <input name="sNo" className={`w-full ${inputClass}`} placeholder="e.g. C-101" onChange={handleInputChange} required />
        </div>

        <div>
          <label className={labelClass}>Cow Name</label>
          <input name="name" className={`w-full ${inputClass}`} placeholder="e.g. Bessie" onChange={handleInputChange} required />
        </div>

        <div className="md:col-span-2 border-b border-white/5 pb-2 mt-4 mb-2">
          <h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Transaction Details</h3>
        </div>

        <div>
          <label className={labelClass}>Buyer Name</label>
          <input name="soldTo" className={`w-full ${inputClass}`} placeholder="Full Name" onChange={handleInputChange} />
        </div>

        <div>
          <label className={labelClass}>Buyer Contact</label>
          <input name="contact" className={`w-full ${inputClass}`} placeholder="Phone Number" onChange={handleInputChange} />
        </div>

        <div>
          <label className={labelClass}>Sale Amount</label>
          <input name="soldAmount" className={`w-full ${inputClass}`} placeholder="Price (UGX/KES/USD)" onChange={handleInputChange} />
        </div>

        <div>
          <label className={labelClass}>Sale Date</label>
          <input name="saleDate" type="date" className={`w-full ${inputClass}`} onChange={handleInputChange} />
        </div>

        <div>
          <label className={labelClass}>Weight at Sale (kg)</label>
          <input name="weightAtSale" className={`w-full ${inputClass}`} placeholder="e.g. 450kg" onChange={handleInputChange} />
        </div>

        <div>
          <label className={labelClass}>Reason for Sale</label>
          <input name="reason" className={`w-full ${inputClass}`} placeholder="e.g. Culling, Market price, etc." onChange={handleInputChange} />
        </div>

        <div className="md:col-span-2 pt-6">
          <button type="submit" className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 shadow-2xl transition-all active:scale-95">
            <MdOutlineSell size={20}/> Finalize Sale & Archive
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddSoldCow;
