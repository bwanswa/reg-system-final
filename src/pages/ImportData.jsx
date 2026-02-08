import React, { useState } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc, Timestamp } from "firebase/firestore";
import * as XLSX from 'xlsx';
import { MdFileUpload, MdCloudUpload } from "react-icons/md";

const ImportData = () => {
  const [uploading, setUploading] = useState(false);

  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    const user = auth.currentUser;

    reader.onload = async (evt) => {
      try {
        setUploading(true);
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);

        if (data.length === 0) throw new Error("The Excel file is empty.");

        const cattleRef = collection(db, "cattle");

        for (const row of data) {
          await addDoc(cattleRef, {
            ...row,
            userId: user.uid,
            createdAt: Timestamp.now(),
            status: row.status || "Active"
          });
        }
        alert(`Successfully imported ${data.length} records from Excel!`);
      } catch (err) {
        alert("Excel Import failed: " + err.message);
      } finally {
        setUploading(false);
        e.target.value = null;
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto text-white">
      <h1 className="text-4xl font-black uppercase mb-10 tracking-tighter">Import Excel</h1>
      <div className="bg-black/20 border border-white/10 p-12 rounded-[3rem] text-center backdrop-blur-md">
        <MdCloudUpload size={80} className={`mx-auto mb-6 ${uploading ? 'text-green-500 animate-bounce' : 'text-gray-600'}`} />
        <p className="text-gray-400 mb-8 uppercase text-[10px] font-black tracking-widest">
          {uploading ? 'Processing Spreadsheet...' : 'Select a Microsoft Excel (.xlsx) file to bulk upload'}
        </p>
        <label className="bg-white/5 border border-white/10 hover:border-green-500 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 mx-auto w-max cursor-pointer transition-all">
          <MdFileUpload size={20} /> Select Excel File
          <input type="file" accept=".xlsx, .xls" onChange={handleExcelUpload} className="hidden" disabled={uploading} />
        </label>
      </div>
    </div>
  );
};

export default ImportData;
