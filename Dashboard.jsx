import React from 'react';
import Sidebar from './Sidebar';
import { useNavigate, Routes, Route, useLocation } from 'react-router-dom';
import { Settings, CheckCircle2, XCircle, Mail, ShieldAlert, ShieldCheck, User as UserIcon } from 'lucide-react';

// Quick placeholder component for individual modules
const ModuleContent = ({ title }) => (
  <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 min-h-[400px]">
    <h2 className="text-3xl font-bold text-slate-800 mb-6">{title}</h2>
    <div className="p-12 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-400">
      <p className="text-lg">Module content and management tools for {title} will appear here.</p>
      <p className="text-sm mt-2">Ready for database integration.</p>
    </div>
  </div>
);

const ManageModules = () => {
  // Simulated User and Role Data
  const users = [
    { id: 1, name: 'John Doe', email: 'super@pb.com', role: 'Super Access', modules: ['All'] },
    { id: 2, name: 'Jane Smith', email: 'admin_hr@pb.com', role: 'Admin Access', modules: ['HR & Payroll', 'Attendance'] },
    { id: 3, name: 'Mike Ross', email: 'user_fin@pb.com', role: 'User Access', modules: ['Accounting'] },
  ];

  const getRoleBadge = (role) => {
    if (role === 'Super Access') return <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><ShieldAlert size={12}/> Super</span>;
    if (role === 'Admin Access') return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><ShieldCheck size={12}/> Admin</span>;
    return <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"><UserIcon size={12}/> User</span>;
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Org & User Management</h2>
        <button onClick={() => window.history.back()} className="text-slate-500 hover:text-indigo-600 font-medium text-sm">← Back to Portal</button>
      </div>
      
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User / Email</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Access Level</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Modules</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-5">
                  <div className="font-bold text-slate-700">{user.name}</div>
                  <div className="text-xs text-slate-400">{user.email}</div>
                </td>
                <td className="px-6 py-5">
                  {getRoleBadge(user.role)}
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-wrap gap-1">
                    {user.modules.map(m => (
                      <span key={m} className="bg-indigo-50 text-indigo-600 text-[10px] px-2 py-0.5 rounded font-bold">{m}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="text-indigo-600 hover:underline text-sm font-bold">
                    Edit Permissions
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-indigo-900 text-sm">Role Hierarchy Notice</h4>
          <p className="text-indigo-700 text-xs">Super Admins manage Admins and Users. Admins manage User access to specific assigned modules.</p>
        </div>
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition">Add New User</button>
      </div>
    </div>
  );
};

const ModuleGrid = () => {
  const navigate = useNavigate();
  const modules = [
    { id: 'hr-payroll', name: 'HR & Payroll', icon: '💼', color: 'bg-indigo-500', desc: 'Manage employees, salaries, and compliance.' },
    { id: 'attendance', name: 'Attendance', icon: '📅', color: 'bg-orange-500', desc: 'Track time, leaves, and geofencing.' },
    { id: 'accounting', name: 'Accounting', icon: '📈', color: 'bg-green-500', desc: 'Financial reports and ledger tracking.' },
    { id: 'inventory', name: 'Inventory', icon: '📦', color: 'bg-blue-500', desc: 'Stock monitoring and supply chain.' },
    { id: 'store', name: 'Marketplace', icon: '➕', color: 'bg-slate-400', desc: 'Browse and activate new business modules.', isStore: true },
  ];

  return (
    <div className="max-w-6xl mx-auto py-8">
      <header className="relative flex flex-col items-center justify-center mb-16 reveal active">
        <button 
          onClick={() => navigate('/dashboard/manage')}
          className="absolute right-4 top-0 flex items-center gap-2 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100 text-slate-600 hover:text-indigo-600 hover:shadow-md transition-all font-bold text-sm"
        >
          <Settings size={18} />
          Manage Portal
        </button>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4 text-center">System <span className="text-indigo-600">Portal</span></h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto text-center">Welcome back, Administrator. Select a workspace below to manage your operations.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {modules.map((mod) => (
          <div 
            key={mod.id} 
            onClick={() => navigate(mod.isStore ? '/dashboard/store' : `/dashboard/${mod.id}`)}
            className={`relative overflow-hidden bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-indigo-100 transition-all cursor-pointer group transform hover:-translate-y-2`}
          >
            <div className={`w-16 h-16 ${mod.color} text-white rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
              {mod.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">{mod.name}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{mod.desc}</p>
            <div className="mt-6 flex items-center text-indigo-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              Open Module ➜
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const location = useLocation();
  const isOverview = location.pathname === '/dashboard' || location.pathname === '/dashboard/';

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {!isOverview && <Sidebar />}
      <main className="flex-1 p-10 overflow-y-auto">
        <Routes>
          <Route path="/" element={<ModuleGrid />} />
          <Route path="/manage" element={<ManageModules />} />
          <Route path="/hr-payroll" element={<ModuleContent title="HR & Payroll System" />} />
          <Route path="/attendance" element={<ModuleContent title="Attendance System" />} />
          <Route path="/accounting" element={<ModuleContent title="Accounting System" />} />
          <Route path="/inventory" element={<ModuleContent title="Inventory System" />} />
          <Route path="/store" element={<ModuleContent title="Module Marketplace" />} />
          <Route path="/settings" element={<ModuleContent title="System Settings" />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;