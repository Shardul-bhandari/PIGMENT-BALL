import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, CalendarCheck, Calculator, Package, PlusCircle, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'HR & Payroll', path: '/dashboard/hr-payroll', icon: Briefcase },
    { name: 'Attendance', path: '/dashboard/attendance', icon: CalendarCheck },
    { name: 'Accounting', path: '/dashboard/accounting', icon: Calculator },
    { name: 'Inventory', path: '/dashboard/inventory', icon: Package },
    { name: 'Add Modules', path: '/dashboard/store', icon: PlusCircle },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0 shadow-2xl">
      <div className="p-8 text-xl font-bold tracking-widest border-b border-slate-800">
        PB ADMIN
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-900/20 hover:text-red-400 transition-colors">
          <LogOut size={20} />
          <span className="font-medium text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;