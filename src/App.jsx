import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import AddActiveHerd from './pages/AddActiveHerd';
import ActiveHerd from './pages/ActiveHerd';
import AddSoldCow from './pages/AddSoldCow';
import SoldCows from './pages/SoldCows';
import ImportData from './pages/ImportData';
import ExportData from './pages/ExportData';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute'; // Import our new bodyguard
import { auth } from './firebase';
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Matching your high-end terminal theme for the loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white font-black uppercase tracking-[0.5em]">
        Authenticating Terminal...
      </div>
    );
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-black overflow-hidden">
        {/* Only show Sidebar if user is logged in AND on a protected route */}
        {user && <Sidebar filters={filters} setFilters={setFilters} />}
        
        <main className="flex-1 overflow-x-hidden relative">
          <Routes>
            {/* Public Route */}
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            
            {/* All internal routes wrapped in ProtectedRoute for cattle_cms check */}
            <Route path="/" element={
              <ProtectedRoute> <Dashboard /> </ProtectedRoute>
            } />
            
            <Route path="/add-active" element={
              <ProtectedRoute> <AddActiveHerd /> </ProtectedRoute>
            } />
            
            <Route path="/active" element={
              <ProtectedRoute> <ActiveHerd globalFilters={filters} /> </ProtectedRoute>
            } />
            
            <Route path="/add-sold" element={
              <ProtectedRoute> <AddSoldCow /> </ProtectedRoute>
            } />
            
            <Route path="/sold" element={
              <ProtectedRoute> <SoldCows globalFilters={filters} /> </ProtectedRoute>
            } />
            
            <Route path="/import" element={
              <ProtectedRoute> <ImportData /> </ProtectedRoute>
            } />
            
            <Route path="/export" element={
              <ProtectedRoute> <ExportData /> </ProtectedRoute>
            } />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
