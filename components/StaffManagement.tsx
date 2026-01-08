
import React, { useState, useEffect } from 'react';
import { User, UserRole, Group } from '../types';
import { UserPlus, Shield, Trash2, Check, Percent, X, Plus } from 'lucide-react';

interface StaffManagementProps {
  users: User[];
  groups: Group[];
  onAddUser: (user: Omit<User, 'id' | 'centerId'>) => void;
  onDeleteUser: (id: string) => void;
  onUpdateUserGroups: (userId: string, groupIds: string[]) => void;
  onUpdateUserSalary: (userId: string, percentage: number) => void;
}

const StaffManagement: React.FC<StaffManagementProps> = ({ 
  users, 
  groups, 
  onAddUser, 
  onDeleteUser, 
  onUpdateUserGroups, 
  onUpdateUserSalary 
}) => {
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  // Lokal state form ma'lumotlari uchun
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    role: UserRole.TEACHER,
    groupIds: [] as string[],
    salaryPercentage: 40
  });

  // Tahrirlash tugmasi bosilganda
  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      username: user.username,
      password: '', // Parolni o'zgartirish shart emas
      role: user.role,
      groupIds: Array.isArray(user.groupIds) ? [...user.groupIds] : [], // Clone array to avoid reference issues
      salaryPercentage: user.salaryPercentage || 40
    });
    setShowModal(true);
  };

  // Guruhni tanlash yoki olib tashlash (Checkbox mantiqi)
  const toggleGroupSelection = (groupId: string) => {
    setFormData(prev => {
      const currentIds = [...prev.groupIds];
      const index = currentIds.indexOf(groupId);
      
      if (index > -1) {
        // Agar guruh allaqachon bor bo'lsa, uni olib tashlaymiz
        currentIds.splice(index, 1);
      } else {
        // Agar guruh yo'q bo'lsa, uni qo'shamiz
        currentIds.push(groupId);
      }
      
      return {
        ...prev,
        groupIds: currentIds
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      // Mavjud xodimni tahrirlash - MA'LUMOTLARNI SAQLASH
      onUpdateUserGroups(editingUser.id, formData.groupIds);
      onUpdateUserSalary(editingUser.id, formData.salaryPercentage);
    } else {
      // Yangi xodim qo'shish
      onAddUser({
        name: formData.name,
        username: formData.username,
        password: formData.password,
        role: formData.role,
        groupIds: formData.groupIds,
        salaryPercentage: formData.salaryPercentage
      });
    }
    
    // Modalni yopish va tozalash
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', username: '', password: '', role: UserRole.TEACHER, groupIds: [], salaryPercentage: 40 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button 
          onClick={() => { 
            setEditingUser(null); 
            setFormData({ name: '', username: '', password: '', role: UserRole.TEACHER, groupIds: [], salaryPercentage: 40 });
            setShowModal(true); 
          }}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all"
        >
          <UserPlus size={20} />
          <span>Yangi xodim qo'shish</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
              <th className="px-6 py-4">F.I.SH</th>
              <th className="px-6 py-4">Lavozimi</th>
              <th className="px-6 py-4">Oylik ulushi</th>
              <th className="px-6 py-4">Guruhlari</th>
              <th className="px-6 py-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50 transition-all">
                <td className="px-6 py-4 font-bold text-gray-800">{u.name}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${u.role === UserRole.DIRECTOR ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                    {u.role === UserRole.DIRECTOR ? 'Direktor' : 'O\'qituvchi'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 font-black text-indigo-600">
                     <Percent size={14} />
                     {u.role === UserRole.DIRECTOR ? '—' : (u.salaryPercentage || 40) + '%'}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {u.role === UserRole.TEACHER ? (
                      (u.groupIds?.length || 0) > 0 ? (
                        u.groupIds?.map(gid => {
                          const gName = groups.find(g => g.id === gid)?.name;
                          return gName ? (
                            <span key={gid} className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-[10px] font-bold border border-indigo-100">
                              {gName}
                            </span>
                          ) : null;
                        })
                      ) : (
                        <span className="text-gray-300 text-xs italic">Guruh yo'q</span>
                      )
                    ) : (
                      <span className="text-purple-400 text-xs font-bold">Barcha guruhlar</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                   <button 
                      onClick={() => handleEditUser(u)}
                      className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-all"
                      title="Tahrirlash va Guruhlar"
                    >
                      <Shield size={18}/>
                    </button>
                   {u.role !== UserRole.DIRECTOR && (
                     <button 
                        onClick={() => onDeleteUser(u.id)}
                        className="text-red-400 hover:text-red-600 p-2"
                        title="O'chirish"
                      ><Trash2 size={18}/></button>
                   )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold text-gray-800">{editingUser ? `${formData.name} - Sozlash` : 'Yangi xodim qo\'shish'}</h3>
               <button onClick={() => { setShowModal(false); setEditingUser(null); }} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {!editingUser && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">F.I.SH</label>
                    <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Login</label>
                    <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Parol</label>
                    <input required type="password" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Oylik foizi (%)</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl outline-none font-bold text-indigo-700" 
                  value={formData.salaryPercentage} 
                  onChange={(e) => setFormData({...formData, salaryPercentage: Number(e.target.value)})} 
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Guruhlarni biriktirish yoki olib tashlash</label>
                <div className="grid grid-cols-1 gap-2 max-h-[250px] overflow-y-auto p-3 border rounded-2xl bg-gray-50 custom-scrollbar">
                  {groups.length === 0 ? (
                    <p className="text-xs text-gray-400 italic p-2 text-center">Hali guruhlar yaratilmagan</p>
                  ) : (
                    groups.map(g => {
                      const isAssigned = formData.groupIds.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => toggleGroupSelection(g.id)}
                          className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all border shadow-sm ${
                            isAssigned 
                              ? 'bg-indigo-600 text-white border-indigo-700' 
                              : 'bg-white text-gray-600 border-gray-100 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex flex-col items-start text-left">
                            <span className="truncate w-48">{g.name}</span>
                            <span className={`text-[9px] font-medium ${isAssigned ? 'text-indigo-200' : 'text-gray-400'}`}>{g.subject}</span>
                          </div>
                          {isAssigned ? (
                            <div className="bg-white/20 p-1 rounded-md"><Check size={16} /></div>
                          ) : (
                            <div className="bg-gray-50 p-1 rounded-md border border-gray-100"><Plus size={16} className="text-gray-300" /></div>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              <div className="pt-4 flex space-x-3">
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); setEditingUser(null); }} 
                  className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl transition-all"
                >
                  Bekor qilish
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-95"
                >
                  {editingUser ? 'Saqlash' : 'Xodimni qo\'shish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;
