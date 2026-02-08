import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, onSnapshot, query, where } from "firebase/firestore";

const SoldCows = ({ globalFilters = {} }) => {
  const [soldCows, setSoldCows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(
      collection(db, "cattle"), 
      where("status", "==", "Sold"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setSoldCows(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredSales = soldCows.filter(cow => 
    !globalFilters.name || cow.name?.toLowerCase().includes(globalFilters.name.toLowerCase())
  );

  return (
    <div className="p-8 text-white">
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-10">Sales Archive</h1>
      <div className="bg-black/20 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-md">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-[10px] uppercase text-gray-500 font-black tracking-widest">
            <tr>
              <th className="p-8">Tag</th>
              <th className="p-8">Name</th>
              <th className="p-8">Buyer</th>
              <th className="p-8 text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4" className="p-20 text-center animate-pulse uppercase text-[10px] font-black tracking-widest text-gray-600">Loading History...</td></tr>
            ) : filteredSales.map(cow => (
              <tr key={cow.id} className="border-t border-white/5 hover:bg-white/5 transition-all">
                <td className="p-8 text-red-400 font-mono text-sm">{cow.sNo}</td>
                <td className="p-8 font-black uppercase text-sm">{cow.name}</td>
                <td className="p-8 text-gray-400 uppercase text-xs font-bold">{cow.soldTo || "Unknown"}</td>
                <td className="p-8 text-right font-black text-green-500">{cow.soldAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SoldCows;
