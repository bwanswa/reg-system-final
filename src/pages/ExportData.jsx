import React from 'react';
import { db, auth } from '../firebase';
import { collection, getDocs, query, where } from "firebase/firestore";
import xlsx from "json-as-xlsx";
import { MdFileDownload, MdTableChart } from "react-icons/md";

const ExportData = () => {
  const exportToExcel = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Unauthorized access.");

    try {
      const q = query(collection(db, "cattle"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ ...doc.data() }));

      if (data.length === 0) return alert("No records found in your registry to export.");

      let excelData = [
        {
          sheet: "Cattle Registry",
          columns: Object.keys(data[0] || {}).map(key => ({ label: key.toUpperCase(), value: key })),
          content: data,
        },
      ];

      let settings = { 
        fileName: `Herd_Registry_Backup_${new Date().toLocaleDateString()}`,
        extraLength: 3 
      };
      
      xlsx(excelData, settings);
    } catch (err) {
      alert("Excel Export failed: " + err.message);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto text-white">
      <h1 className="text-4xl font-black uppercase mb-10 tracking-tighter">Export Excel</h1>
      <div className="bg-black/20 border border-white/10 p-12 rounded-[3rem] text-center backdrop-blur-md">
        <MdTableChart size={80} className="mx-auto text-green-500 mb-6 opacity-50" />
        <p className="text-gray-400 mb-8 uppercase text-[10px] font-black tracking-widest">Download your private cattle registry as a Microsoft Excel (.xlsx) file</p>
        <button onClick={exportToExcel} className="bg-green-600 hover:bg-green-500 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 mx-auto transition-all active:scale-95">
          <MdFileDownload size={20} /> Generate Excel File
        </button>
      </div>
    </div>
  );
};

export default ExportData;
