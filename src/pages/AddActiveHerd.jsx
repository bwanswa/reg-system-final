import React, { useState } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { useNavigate } from 'react-router-dom';
import { MdSave, MdArrowBack } from "react-icons/md";

const AddActiveHerd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    sNo: '', name: '', farmLocation: '', category: '',
    isMilkingCow: 'No', isMilkingCalve: 'No', calvingDOB: '',
    milkQty: '', isPregnant: 'No', doc: '', edd: '',
    procurementDate: '', procurementMarket: '', procuredAmount: '',
    dob: '', mother: '', father: '', currentAge: '',
    birthCount: '', sicknessHistory: '', treatment: '', status: 'Active'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert("You must be logged in to register cattle.");

    try {
      await addDoc(collection(db, "cattle"), {
        ...formData,
        userId: user.uid, // Ensuring data belongs to this user
        createdAt: Timestamp.now()
      });
      alert("Cattle Registered Successfully!");
      navigate('/active');
    } catch (err) {
      console.error("Firebase Error:", err);
      alert("Error saving to database.");
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto text-white">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 uppercase text-[10px] font-black tracking-widest transition-all">
        <MdArrowBack /> Cancel & Return
      </button>

      <div className="mb-10">
        <h1 className="text-4xl font-black uppercase tracking-tighter">Register New Cattle</h1>
        <p className="text-green-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Cloud Database Entry • 22 Mandatory Fields</p>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-[3rem] p-10 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-2xl backdrop-blur-md">
        
        <div className="md:col-span-3 border-b border-white/5 pb-2"><h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">1. Basic Identity</h3></div>
        <InputField label="S/No (Tag Number)" name="sNo" value={formData.sNo} onChange={handleInputChange} placeholder="e.g. C-101" required />
        <InputField label="Name" name="name" value={formData.name} onChange={handleInputChange} placeholder="e.g. Bessie" required />
        <InputField label="Farm Location" name="farmLocation" value={formData.farmLocation} onChange={handleInputChange} placeholder="e.g. Barn A" />
        <InputField label="Category / Breed" name="category" value={formData.category} onChange={handleInputChange} placeholder="e.g. Ayrshire" />
        <InputField label="Current Age" name="currentAge" value={formData.currentAge} onChange={handleInputChange} placeholder="e.g. 3.5 Years" />

        <div className="md:col-span-3 border-b border-white/5 pb-2 mt-4"><h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">2. Production & Milking</h3></div>
        <SelectField label="Milking Cow?" name="isMilkingCow" value={formData.isMilkingCow} onChange={handleInputChange} options={["No", "Yes"]} />
        <SelectField label="Milking Calve?" name="isMilkingCalve" value={formData.isMilkingCalve} onChange={handleInputChange} options={["No", "Yes"]} />
        <InputField label="Daily Milk Qty" name="milkQty" value={formData.milkQty} onChange={handleInputChange} placeholder="e.g. 15L" />
        <InputField label="Last Calving Date" name="calvingDOB" type="date" value={formData.calvingDOB} onChange={handleInputChange} />
        <InputField label="Number of Births" name="birthCount" type="number" value={formData.birthCount} onChange={handleInputChange} />

        <div className="md:col-span-3 border-b border-white/5 pb-2 mt-4"><h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">3. Reproduction Details</h3></div>
        <SelectField label="Is Pregnant?" name="isPregnant" value={formData.isPregnant} onChange={handleInputChange} options={["No", "Yes"]} />
        <InputField label="Conceiving Date (DOC)" name="doc" type="date" value={formData.doc} onChange={handleInputChange} />
        <InputField label="Exp. Delivery (EDD)" name="edd" type="date" value={formData.edd} onChange={handleInputChange} />

        <div className="md:col-span-3 border-b border-white/5 pb-2 mt-4"><h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">4. Origin & Lineage</h3></div>
        <InputField label="Procurement Date" name="procurementDate" type="date" value={formData.procurementDate} onChange={handleInputChange} />
        <InputField label="Procurement Market" name="procurementMarket" value={formData.procurementMarket} onChange={handleInputChange} />
        <InputField label="Procured Amount" name="procuredAmount" value={formData.procuredAmount} onChange={handleInputChange} />
        <InputField label="Actual D.O.B" name="dob" type="date" value={formData.dob} onChange={handleInputChange} />
        <InputField label="Mother Tag" name="mother" value={formData.mother} onChange={handleInputChange} />
        <InputField label="Father Tag" name="father" value={formData.father} onChange={handleInputChange} />

        <div className="md:col-span-3 border-b border-white/5 pb-2 mt-4"><h3 className="text-[10px] font-black uppercase text-gray-500 tracking-widest">5. Health & Treatment</h3></div>
        <textarea name="sicknessHistory" value={formData.sicknessHistory} onChange={handleInputChange} placeholder="Describe sickness history..." className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-green-500 h-24 text-white" />
        <textarea name="treatment" value={formData.treatment} onChange={handleInputChange} placeholder="Describe treatment..." className="bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-green-500 h-24 text-white" />

        <div className="md:col-span-3 pt-10 border-t border-white/5 flex justify-end">
          <button type="submit" className="bg-green-600 px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center gap-3 shadow-2xl hover:bg-green-500 transition-all">
            <MdSave size={20}/> Finalize Registration
          </button>
        </div>
      </form>
    </div>
  );
};

const InputField = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest pl-2">{label}</label>
    <input {...props} className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-green-500 transition-all placeholder:text-gray-700" />
  </div>
);

const SelectField = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest pl-2">{label}</label>
    <select {...props} className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-green-500 transition-all appearance-none">
      {options.map(opt => <option key={opt} value={opt} className="bg-[#022c22]">{opt}</option>)}
    </select>
  </div>
);

export default AddActiveHerd;
