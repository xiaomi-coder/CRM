
import React from 'react';
import { LayoutDashboard, Users, Wallet, CalendarCheck, Settings as SettingsIcon, BrainCircuit, LogOut, ShieldCheck, Banknote, Receipt, Target, Library, Building, Megaphone, Activity, ShieldAlert } from 'lucide-react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, user, onLogout }) => {
  const isSuperAdmin = user.username === 'admin' && user.id === 'super-admin-71';

  // Creator uchun maxsus menyu
  const creatorMenu = [
    { id: 'creator_dashboard', label: 'Global Dashboard', icon: Activity },
    { id: 'super_centers', label: 'Markazlar Nazorati', icon: Building },
    { id: 'broadcast', label: 'Xabarnomalar', icon: Megaphone },
    { id: 'system_logs', label: 'Tizim Loglari', icon: ShieldAlert },
    { id: 'settings', label: 'Asosiy Sozlamalar', icon: SettingsIcon },
  ];

  // Oddiy Direktor/O'qituvchi menyusi
  const standardMenu = [
    { id: 'dashboard', label: 'Boshqaruv', icon: LayoutDashboard, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'leads', label: 'Lidlar', icon: Target, roles: [UserRole.DIRECTOR] },
    { id: 'groups', label: 'Guruhlar', icon: BrainCircuit, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'attendance', label: 'Davomat', icon: CalendarCheck, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'payments', label: 'To\'lovlar', icon: Wallet, roles: [UserRole.DIRECTOR] },
    { id: 'salary', label: 'Oylik (Maosh)', icon: Banknote, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'expenses', label: 'Xarajatlar', icon: Receipt, roles: [UserRole.DIRECTOR] },
    { id: 'staff', label: 'Xodimlar', icon: ShieldCheck, roles: [UserRole.DIRECTOR] },
    { id: 'students', label: 'O\'quvchilar', icon: Users, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'library', label: 'Kutubxona', icon: Library, roles: [UserRole.DIRECTOR, UserRole.TEACHER] },
    { id: 'settings', label: 'Sozlamalar', icon: SettingsIcon, roles: [UserRole.DIRECTOR] },
  ];

  const currentMenu = isSuperAdmin ? creatorMenu : standardMenu.filter(item => item.roles?.includes(user.role));

  const sidebarBg = isSuperAdmin 
    ? 'bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950' 
    : 'bg-indigo-900';

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className={`w-64 ${sidebarBg} text-white flex flex-col fixed h-full shadow-2xl z-20 border-r border-white/5`}>
        <div className="p-8 flex items-center space-x-3">
          <div className={`${isSuperAdmin ? 'bg-amber-500 shadow-amber-500/50' : 'bg-indigo-500 shadow-indigo-500/50'} p-2 rounded-xl shadow-lg animate-pulse`}>
            <BrainCircuit size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter uppercase italic">EduControl</h1>
            {isSuperAdmin && <span className="text-[10px] font-black text-amber-400 tracking-[0.2em] uppercase">Creator Mode</span>}
          </div>
        </div>
        
        <nav className="flex-1 px-4 mt-4 space-y-2 overflow-y-auto custom-scrollbar">
          {currentMenu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? (isSuperAdmin ? 'bg-amber-500 text-slate-950 shadow-xl shadow-amber-500/20 font-black' : 'bg-white text-indigo-900 shadow-lg font-bold') 
                  : 'text-indigo-200/60 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={22} className={activeTab === item.id ? '' : 'group-hover:scale-110 transition-transform'} />
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5 space-y-4 bg-black/20">
          <div className="flex items-center gap-3 px-2">
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 border border-white/20 flex items-center justify-center text-slate-900 font-black">
                {user.name.charAt(0)}
             </div>
             <div className="flex flex-col">
                <span className="text-xs font-black truncate w-32">{user.name}</span>
                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">{user.role}</span>
             </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full px-4 py-3 flex items-center justify-center space-x-3 text-red-400 hover:bg-red-500 hover:text-white rounded-2xl transition-all border border-red-500/20 font-black text-xs uppercase"
          >
            <LogOut size={16} />
            <span>Chiqish</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-10">
        <header className="mb-10 flex justify-between items-center bg-white/80 backdrop-blur-md p-6 rounded-[2.5rem] shadow-sm border border-gray-100 sticky top-10 z-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
              {currentMenu.find(i => i.id === activeTab)?.label}
            </h2>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mt-1">
              {isSuperAdmin ? 'Tizimning Global Boshqaruv Markazi' : `Markaz Ma'lumotlari: ${user.centerId}`}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
             {isSuperAdmin && (
               <div className="bg-amber-50 border border-amber-100 px-4 py-2 rounded-2xl flex items-center gap-3">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-ping"></div>
                  <span className="text-xs font-black text-amber-700 uppercase tracking-widest">System Online</span>
               </div>
             )}
             <div className="h-10 w-px bg-gray-100 mx-2"></div>
             <div className="text-right">
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">Xush kelibsiz</p>
                <p className="text-sm font-black text-slate-800">{user.name}</p>
             </div>
          </div>
        </header>
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
