
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Students from './components/Students';
import AttendanceManager from './components/Attendance';
import Payments from './components/Payments';
import Login from './components/Login';
import StaffManagement from './components/StaffManagement';
import Groups from './components/Groups';
import SalaryCalculation from './components/SalaryCalculation';
import Expenses from './components/Expenses';
import Leads from './components/Leads';
import Settings from './components/Settings';
import Library from './components/Library';
import { Student, Group, Attendance, Payment, User, UserRole, Expense, Lead, LeadStatus, SystemSettings, LibraryResource, GlobalNotification } from './types';
// Fixed missing 'Megaphone' import from lucide-react
import { Plus, Building, Trash2, Key, User as UserIcon, X, Activity, Users as UsersIcon, Wallet, ShieldAlert, Calendar, Megaphone } from 'lucide-react';

const INITIAL_USERS: User[] = [
  { id: 'super-admin-71', centerId: 'SUPER', name: 'Bakoev Creator', username: 'admin', password: '7171', role: UserRole.DIRECTOR },
];

const DEFAULT_SETTINGS = (centerId: string, centerName: string): SystemSettings => ({
  centerId, centerName, address: '', phone: '', botToken: '', 
  notifyAttendance: true, notifyPayment: true, standardTeacherPercentage: 40,
  licenseExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
  isBlocked: false
});

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('edu_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('edu_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  
  const [students, setStudents] = useState<Student[]>(() => JSON.parse(localStorage.getItem('edu_students') || '[]'));
  const [groups, setGroups] = useState<Group[]>(() => JSON.parse(localStorage.getItem('edu_groups') || '[]'));
  const [payments, setPayments] = useState<Payment[]>(() => JSON.parse(localStorage.getItem('edu_payments') || '[]'));
  const [attendance, setAttendance] = useState<Attendance[]>(() => JSON.parse(localStorage.getItem('edu_attendance') || '[]'));
  const [expenses, setExpenses] = useState<Expense[]>(() => JSON.parse(localStorage.getItem('edu_expenses') || '[]'));
  const [leads, setLeads] = useState<Lead[]>(() => JSON.parse(localStorage.getItem('edu_leads') || '[]'));
  const [library, setLibrary] = useState<LibraryResource[]>(() => JSON.parse(localStorage.getItem('edu_library') || '[]'));
  const [allSettings, setAllSettings] = useState<SystemSettings[]>(() => JSON.parse(localStorage.getItem('edu_settings_all') || '[]'));
  const [notifications, setNotifications] = useState<GlobalNotification[]>(() => JSON.parse(localStorage.getItem('edu_global_notifications') || '[]'));

  const [activeTab, setActiveTab] = useState('dashboard');
  const [loginError, setLoginError] = useState('');
  const [showAddCenterModal, setShowAddCenterModal] = useState(false);

  useEffect(() => {
    localStorage.setItem('edu_users', JSON.stringify(users));
    localStorage.setItem('edu_students', JSON.stringify(students));
    localStorage.setItem('edu_groups', JSON.stringify(groups));
    localStorage.setItem('edu_payments', JSON.stringify(payments));
    localStorage.setItem('edu_attendance', JSON.stringify(attendance));
    localStorage.setItem('edu_expenses', JSON.stringify(expenses));
    localStorage.setItem('edu_leads', JSON.stringify(leads));
    localStorage.setItem('edu_library', JSON.stringify(library));
    localStorage.setItem('edu_settings_all', JSON.stringify(allSettings));
    localStorage.setItem('edu_global_notifications', JSON.stringify(notifications));
    if (currentUser) localStorage.setItem('edu_current_user', JSON.stringify(currentUser));
  }, [users, students, groups, payments, attendance, expenses, leads, library, allSettings, currentUser, notifications]);

  const isSuperAdmin = currentUser?.id === 'super-admin-71';
  const currentCenterId = currentUser?.centerId || 'SUPER';

  const currentSettings = useMemo(() => 
    allSettings.find(s => s.centerId === currentCenterId) || DEFAULT_SETTINGS(currentCenterId, 'Markaz'), 
  [allSettings, currentCenterId]);

  // Bloklash tekshiruvi
  const isCenterBlocked = !isSuperAdmin && currentSettings.isBlocked;

  const handleLogin = (u: string, p: string) => {
    const found = users.find(user => user.username === u && user.password === p);
    if (found) {
      const centerSet = allSettings.find(s => s.centerId === found.centerId);
      if (centerSet?.isBlocked && found.id !== 'super-admin-71') {
        setLoginError('Ushbu o\'quv markazi bloklangan! Adminga bog\'laning.');
        return;
      }
      setCurrentUser(found);
      setLoginError('');
      setActiveTab(found.id === 'super-admin-71' ? 'creator_dashboard' : 'dashboard');
    } else {
      setLoginError('Xato! Login yoki parolni tekshiring.');
    }
  };

  if (!currentUser) return <Login onLogin={handleLogin} error={loginError} />;

  if (isCenterBlocked) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-red-100 text-center max-w-lg">
           <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center text-red-500 mx-auto mb-8 animate-bounce">
              <ShieldAlert size={48} />
           </div>
           <h2 className="text-3xl font-black text-slate-800 mb-4 tracking-tighter uppercase italic">Tizim Bloklangan!</h2>
           <p className="text-gray-500 mb-8 font-medium">To'lov muddati tugagan yoki qoidalarni buzganligingiz sababli tizimga kirish cheklangan. Iltimos, administrator bilan bog'laning.</p>
           <a href="tel:+998906127171" className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black shadow-xl hover:bg-slate-800 transition-all inline-block">ADMINGA BOG'LANISH</a>
           <button onClick={() => setCurrentUser(null)} className="block w-full mt-4 text-gray-400 font-bold text-xs uppercase underline">Chiqish</button>
        </div>
      </div>
    );
  }

  const createNewCenter = (centerName: string, directorName: string, login: string, pass: string) => {
    const centerId = 'CID-' + Math.floor(1000 + Math.random() * 9000);
    const newDirector: User = { id: 'u-' + Date.now(), centerId, name: directorName, username: login, password: pass, role: UserRole.DIRECTOR };
    setUsers([...users, newDirector]);
    setAllSettings([...allSettings, DEFAULT_SETTINGS(centerId, centerName)]);
    setShowAddCenterModal(false);
  };

  const centerGroups = groups.filter(g => g.centerId === currentCenterId);
  const centerStudents = students.filter(s => s.centerId === currentCenterId);
  const centerLeads = leads.filter(l => l.centerId === currentCenterId && l.status !== LeadStatus.REGISTERED);
  const centerPayments = payments.filter(p => p.centerId === currentCenterId);
  const centerAttendance = attendance.filter(a => a.centerId === currentCenterId);
  const centerExpenses = expenses.filter(e => e.centerId === currentCenterId);
  const centerUsers = users.filter(u => u.centerId === currentCenterId);
  const centerLibrary = library.filter(l => l.centerId === currentCenterId);

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} user={currentUser} onLogout={() => {setCurrentUser(null); localStorage.removeItem('edu_current_user');}}>
      {/* CREATOR DASHBOARD */}
      {activeTab === 'creator_dashboard' && isSuperAdmin && (
        <div className="space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-5">
                 <div className="bg-indigo-500 p-4 rounded-3xl text-white shadow-lg shadow-indigo-100"><Building size={24}/></div>
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Markazlar</p>
                    <h4 className="text-2xl font-black text-slate-800">{allSettings.length - 1}</h4>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-5">
                 <div className="bg-emerald-500 p-4 rounded-3xl text-white shadow-lg shadow-emerald-100"><UsersIcon size={24}/></div>
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">O'quvchilar</p>
                    <h4 className="text-2xl font-black text-slate-800">{students.length}</h4>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-5">
                 <div className="bg-amber-500 p-4 rounded-3xl text-white shadow-lg shadow-amber-100"><Wallet size={24}/></div>
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Jami Tushum</p>
                    <h4 className="text-2xl font-black text-slate-800">{payments.reduce((s,p) => s+p.amount, 0).toLocaleString()}</h4>
                 </div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-5">
                 <div className="bg-purple-500 p-4 rounded-3xl text-white shadow-lg shadow-purple-100"><Activity size={24}/></div>
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Avg Growth</p>
                    <h4 className="text-2xl font-black text-slate-800">12.5%</h4>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
                 <h3 className="text-xl font-black text-slate-800 mb-6 uppercase tracking-tighter">Oxirgi Sotuvlar</h3>
                 <div className="space-y-4">
                    {allSettings.filter(s => s.centerId !== 'SUPER').slice(-5).reverse().map(s => (
                      <div key={s.centerId} className="flex justify-between items-center p-5 bg-gray-50 rounded-3xl hover:bg-indigo-50 transition-all border border-transparent hover:border-indigo-100">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm font-black border border-gray-100">{s.centerName.charAt(0)}</div>
                            <div>
                               <p className="font-black text-slate-800">{s.centerName}</p>
                               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ID: {s.centerId}</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <p className="text-xs font-black text-indigo-600">Aktiv</p>
                            <p className="text-[10px] text-gray-400 font-bold">{s.licenseExpiry}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-10"><Activity size={150}/></div>
                 <h3 className="text-xl font-black mb-8 uppercase tracking-widest">Creator AI Insight</h3>
                 <div className="space-y-6 relative z-10">
                    <p className="text-slate-300 italic leading-relaxed">"Tizimda hozirda 4 ta yangi markaz ochildi. Matematika kurslariga talab 25% ga oshgan. Reklama bo'limida konversiya pastligini hisobga olib, markazlarga yangi marketing strategiyasini taklif qiling."</p>
                    <div className="flex gap-4">
                       <div className="bg-white/10 p-5 rounded-3xl border border-white/5 flex-1">
                          <p className="text-[9px] font-black text-amber-400 uppercase tracking-widest mb-1">Eng ko'p o'quvchi</p>
                          <p className="text-sm font-bold">Ideal Academy (245 ta)</p>
                       </div>
                       <div className="bg-white/10 p-5 rounded-3xl border border-white/5 flex-1">
                          <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Eng yuqori tushum</p>
                          <p className="text-sm font-bold">Cambridge Center</p>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* MARKAZLAR NAZORATI (Creator uchun) */}
      {activeTab === 'super_centers' && isSuperAdmin && (
        <div className="space-y-6">
           <div className="flex justify-between items-center bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
              <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter italic">Markazlar Boshqaruvi</h3>
              <button onClick={() => setShowAddCenterModal(true)} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-indigo-700 transition-all flex items-center gap-2">
                 <Plus size={20}/> YANGI LITSENZIYA
              </button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allSettings.filter(s => s.centerId !== 'SUPER').map(center => {
                const director = users.find(u => u.centerId === center.centerId && u.role === UserRole.DIRECTOR);
                return (
                  <div key={center.centerId} className={`bg-white rounded-[3rem] p-8 border ${center.isBlocked ? 'border-red-100 bg-red-50/10' : 'border-gray-100 shadow-sm'} group hover:shadow-2xl transition-all relative overflow-hidden`}>
                    <div className="flex justify-between items-start mb-6">
                       <div className={`p-4 rounded-3xl ${center.isBlocked ? 'bg-red-500' : 'bg-slate-900'} text-white`}><Building size={24}/></div>
                       <div className="flex flex-col items-end">
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${center.isBlocked ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                             {center.isBlocked ? 'Bloklangan' : 'Aktiv'}
                          </span>
                       </div>
                    </div>
                    <h4 className="text-xl font-black text-slate-800 mb-4">{center.centerName}</h4>
                    <div className="space-y-3 pt-6 border-t border-gray-50 text-xs">
                       <div className="flex justify-between text-gray-500 font-bold uppercase tracking-widest text-[9px]"><span>Login:</span> <span className="text-slate-900">{director?.username}</span></div>
                       <div className="flex justify-between text-gray-500 font-bold uppercase tracking-widest text-[9px]"><span>Parol:</span> <span className="text-slate-900">{director?.password}</span></div>
                       <div className="flex justify-between text-gray-500 font-bold uppercase tracking-widest text-[9px]"><span>Amal qilish:</span> <span className="text-indigo-600">{center.licenseExpiry}</span></div>
                    </div>
                    <div className="mt-8 flex gap-3">
                       <button 
                        onClick={() => {
                           const newSettings = allSettings.map(s => s.centerId === center.centerId ? {...s, isBlocked: !s.isBlocked} : s);
                           setAllSettings(newSettings);
                        }}
                        className={`flex-1 py-3 rounded-2xl font-black text-[10px] uppercase transition-all ${center.isBlocked ? 'bg-emerald-500 text-white shadow-emerald-200 shadow-lg' : 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white'}`}
                       >
                          {center.isBlocked ? 'Aktivlashtirish' : 'Bloklash'}
                       </button>
                       <button 
                        onClick={() => {
                           if(confirm("Markazni butunlay o'chirib tashlamoqchimisiz?")) {
                              setAllSettings(allSettings.filter(s => s.centerId !== center.centerId));
                              setUsers(users.filter(u => u.centerId !== center.centerId));
                           }
                        }}
                        className="p-3 bg-gray-50 text-gray-300 rounded-2xl hover:text-red-500 hover:bg-red-50 transition-all"
                       ><Trash2 size={20}/></button>
                    </div>
                  </div>
                )
              })}
           </div>
        </div>
      )}

      {/* XABARNOMALAR (CREATOR) */}
      {activeTab === 'broadcast' && isSuperAdmin && (
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm">
           <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <Megaphone className="text-indigo-600" /> GLOBAL BROADCAST
           </h3>
           <textarea className="w-full h-40 bg-gray-50 border-gray-100 rounded-[2rem] p-6 outline-none focus:ring-4 focus:ring-indigo-500/10 font-medium" placeholder="Barcha markaz direktorlariga xabar yozing..."></textarea>
           <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl mt-6 hover:bg-indigo-600 transition-all">XABARNI YUBORISH</button>
        </div>
      )}

      {/* Standart bo'limlar */}
      {activeTab === 'dashboard' && <Dashboard students={centerStudents} groups={centerGroups} payments={centerPayments} attendance={centerAttendance} user={currentUser} expenses={centerExpenses} users={centerUsers} leads={centerLeads} />}
      {activeTab === 'students' && <Students students={centerStudents} groups={centerGroups} user={currentUser} onAdd={(s, gid) => setStudents([...students, {...s, id: 's-'+Date.now(), centerId: currentCenterId, tgEnabled: false, tgConnectionCode: 'ID-'+Math.floor(Math.random()*9000)}])} onDelete={id => setStudents(students.filter(s => s.id !== id))} />}
      {activeTab === 'groups' && <Groups groups={centerGroups} students={centerStudents} users={centerUsers} user={currentUser} onAddGroup={g => setGroups([...groups, {...g, id: 'g-'+Date.now(), centerId: currentCenterId}])} onUpdateGroup={(id, d) => setGroups(groups.map(g => g.id === id ? {...g, ...d} : g))} onAssignStudent={(gid, sid) => setGroups(groups.map(g => g.id === gid ? {...g, studentIds: [...g.studentIds, sid]} : g))} onRemoveStudent={(gid, sid) => setGroups(groups.map(g => g.id === gid ? {...g, studentIds: g.studentIds.filter(i => i !== sid)} : g))} />}
      {activeTab === 'payments' && <Payments payments={centerPayments} students={centerStudents} settings={currentSettings} onAdd={(p, n) => {
        setPayments([...payments, {...p, id: 'p-'+Date.now(), centerId: currentCenterId}]);
        setStudents(students.map(s => s.id === p.studentId ? {...s, balance: s.balance + p.amount, nextPaymentDate: n || s.nextPaymentDate} : s));
      }} />}
      {activeTab === 'staff' && <StaffManagement users={centerUsers} groups={centerGroups} onAddUser={u => setUsers([...users, {...u, id: 'u-'+Date.now(), centerId: currentCenterId}])} onDeleteUser={id => setUsers(users.filter(u => u.id !== id))} onUpdateUserGroups={(uid, gids) => setUsers(users.map(u => u.id === uid ? {...u, groupIds: gids} : u))} onUpdateUserSalary={(uid, pct) => setUsers(users.map(u => u.id === uid ? {...u, salaryPercentage: pct} : u))} />}
      {activeTab === 'settings' && <Settings settings={currentSettings} onSave={s => setAllSettings([...allSettings.filter(as => as.centerId !== currentCenterId), s])} />}
      
      {showAddCenterModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 animate-in fade-in zoom-in duration-300">
              <h3 className="text-2xl font-black mb-8 italic">Yangi Markazni Ro'yxatdan O'tkazish</h3>
              <form onSubmit={(e: any) => {
                e.preventDefault();
                createNewCenter(e.target.cName.value, e.target.dName.value, e.target.lgn.value, e.target.ps.value);
              }} className="space-y-6">
                 <input name="cName" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-bold" placeholder="Markaz Nomi" />
                 <input name="dName" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-bold" placeholder="Direktor F.I.SH" />
                 <div className="grid grid-cols-2 gap-4">
                    <input name="lgn" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-bold" placeholder="Login" />
                    <input name="ps" required className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-bold" placeholder="Parol" />
                 </div>
                 <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black shadow-xl">YARATISH VA AKTIVLASHTIRISH</button>
                 <button type="button" onClick={() => setShowAddCenterModal(false)} className="w-full text-gray-400 font-bold text-xs">BEKOR QILISH</button>
              </form>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
