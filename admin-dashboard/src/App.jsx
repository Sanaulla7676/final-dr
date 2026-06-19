import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Settings, Video } from 'lucide-react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';

const Sidebar = () => (
  <div className="w-64 bg-teal-primary text-white h-screen flex flex-col fixed left-0 top-0">
    <div className="p-6 text-2xl font-bold border-b border-teal-secondary">
      Dr. Varsha Panel
    </div>
    <nav className="flex-1 p-4 space-y-2">
      <Link to="/" className="flex items-center gap-3 p-3 rounded hover:bg-teal-secondary transition">
        <LayoutDashboard size={20} /> Dashboard Overview
      </Link>
      <Link to="/appointments" className="flex items-center gap-3 p-3 rounded hover:bg-teal-secondary transition">
        <Calendar size={20} /> Appointments
      </Link>
      <Link to="/patients" className="flex items-center gap-3 p-3 rounded hover:bg-teal-secondary transition">
        <Users size={20} /> Patients
      </Link>
      <Link to="/video" className="flex items-center gap-3 p-3 rounded hover:bg-teal-secondary transition">
        <Video size={20} /> Video Consult
      </Link>
      <Link to="/settings" className="flex items-center gap-3 p-3 rounded hover:bg-teal-secondary transition">
        <Settings size={20} /> Settings
      </Link>
    </nav>
  </div>
);

const Overview = () => {
  const [appointments, setAppointments] = useState([]);
  
  useEffect(() => {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
       const docs = [];
       snapshot.forEach(doc => docs.push({ id: doc.id, ...doc.data() }));
       setAppointments(docs);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center justify-between">
        Dashboard Overview
        <span className="bg-green-100 text-green-700 text-sm py-1 px-3 rounded-full flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span> Live Sync Enabled
        </span>
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm">Total Patients</div>
          <div className="text-3xl font-bold text-teal-primary mt-2">8,042</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm">Live Appointments</div>
          <div className="text-3xl font-bold text-teal-primary mt-2">{appointments.length}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm">Today's Appointments</div>
          <div className="text-3xl font-bold text-teal-primary mt-2">
             {appointments.filter(a => a.date && a.date.includes('Dec 15')).length}
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="text-gray-500 text-sm">Pending Video Calls</div>
          <div className="text-3xl font-bold text-teal-primary mt-2">
             {appointments.filter(a => a.service === 'Video Consultation').length}
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h2 className="font-bold text-gray-800">Recent Appointments (Live DB)</h2>
        </div>
        {appointments.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No appointments synced yet. Try booking one from the public site!
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {appointments.map(app => (
              <div key={app.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${app.service === 'Video Consultation' ? 'bg-blue-500' : 'bg-teal-500'}`}>
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{app.name}</h4>
                    <div className="text-sm text-gray-500">{app.email} • {app.phone}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-teal-primary">{app.date} at {app.timeSlot}</div>
                  <div className="text-sm font-semibold text-gray-500">{app.service} ({app.fee})</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="flex bg-gray-50 min-h-screen">
        <Sidebar />
        <div className="flex-1 ml-64 overflow-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/appointments" element={<div className="p-8"><h1 className="text-3xl font-bold">Appointments Management</h1></div>} />
            <Route path="/patients" element={<div className="p-8"><h1 className="text-3xl font-bold">Patient Records</h1></div>} />
            <Route path="/video" element={<div className="p-8"><h1 className="text-3xl font-bold">Video Session Waiting Room</h1></div>} />
            <Route path="/settings" element={<div className="p-8"><h1 className="text-3xl font-bold">System Settings</h1></div>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
