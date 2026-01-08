
import React, { useState } from 'react';
import { Search, Plus, Trash2, Phone, Calendar, Wallet, User as UserIcon, Users, X, AlertCircle, MessageCircle, Copy, Link as LinkIcon } from 'lucide-react';
import { Student, Group, User, UserRole } from '../types';

interface StudentsProps {
  students: Student[];
  groups: Group[];
  user: User;
  onAdd: (student: Omit<Student, 'id' | 'centerId' | 'tgEnabled' | 'tgConnectionCode'>, groupId?: string) => void;
  onDelete: (id: string) => void;
}

const Students: React.FC<StudentsProps> = ({ students, groups, user, onAdd, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    selectedGroupId: ''
  });

  const isDirector = user.role === UserRole.DIRECTOR;

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.phone.includes(searchTerm)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      name: formData.name,
      phone: formData.phone,
      parentName: formData.parentName,
      parentPhone: formData.parentPhone,
      balance: 0,
      coins: 0,
      joinedDate: new Date().toISOString().split('T')[0]
    }, formData.selectedGroupId || undefined);
    
    setShowAddModal(false);
    setFormData({ name: '', phone: '', parentName: '', parentPhone: '', selectedGroupId: '' });
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    alert('Ulanish kodi nushalandi: ' + code + '\n\nOta-onaga ushbu kodni yuboring. Ular botga ushbu kodni yozishlari kerak.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Ism yoki telefon orqali qidirish..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {isDirector && (
            <button 
              onClick={() => setShowAddModal(true)}
              className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              + Yangi o'quvchi
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-6 py-4">O'quvchi</th>
                <th className="px-6 py-4">Telegram Bot (Ulanish)</th>
                <th className="px-6 py-4">Ota-onasi</th>
                <th className="px-6 py-4">Balans</th>
                <th className="px-6 py-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{student.name}</div>
                        <div className="text-xs text-gray-400">{student.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                       <div className="flex items-center gap-2">
                          <button 
                             onClick={() => copyCode(student.tgConnectionCode)}
                             className="bg-white hover:bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg border border-indigo-100 font-black text-[10px] flex items-center gap-2 transition-all"
                             title="Kodni nushalash"
                          >
                            {student.tgConnectionCode}
                            <Copy size={10} />
                          </button>
                          {student.tgChatId ? (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                              <MessageCircle size={10} fill="currentColor" />
                              ULANGAN
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                              <LinkIcon size={10} />
                              KUTILMOQDA
                            </span>
                          )}
                       </div>
                       <p className="text-[9px] text-gray-400 italic leading-tight max-w-[150px]">
                         {student.tgChatId ? "Xabarnomalar yuborish faol" : "Botga shu kodni yozish kerak"}
                       </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs">
                      <div className="font-bold text-gray-700">{student.parentName}</div>
                      <div className="text-gray-400">{student.parentPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`font-black text-sm ${student.balance >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {student.balance.toLocaleString()} so'm
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {isDirector && (
                      <button onClick={() => setShowDeleteConfirm(student.id)} className="p-2 text-gray-300 hover:text-red-600 transition-all opacity-0 group-hover:opacity-100">
                        <Trash2 size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {isDirector && showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Yangi o'quvchi qo'shish</h3>
                <button onClick={() => setShowAddModal(false)}><X size={24}/></button>
             </div>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-4">
                      <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest border-b border-indigo-50 pb-2">Asosiy ma'lumotlar</p>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ism Familiya</label>
                        <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Telefon</label>
                        <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                      </div>
                   </div>
                   <div className="space-y-4">
                      <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest border-b border-indigo-50 pb-2">Ota-ona ma'lumotlari</p>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">F.I.SH (Ota yoki ona)</label>
                        <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.parentName} onChange={(e) => setFormData({...formData, parentName: e.target.value})} />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ota-ona telefoni</label>
                        <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.parentPhone} onChange={(e) => setFormData({...formData, parentPhone: e.target.value})} />
                      </div>
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Guruhga biriktirish</label>
                   <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.selectedGroupId} onChange={(e) => setFormData({...formData, selectedGroupId: e.target.value})}>
                      <option value="">Guruhni tanlang...</option>
                      {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                   </select>
                </div>
                <div className="flex gap-4">
                   <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-3 font-bold text-gray-500">Bekor qilish</button>
                   <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg">Saqlash</button>
                </div>
             </form>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm">
             <div className="bg-red-50 text-red-500 p-4 rounded-full w-fit mx-auto mb-4"><AlertCircle size={32}/></div>
             <h3 className="text-xl font-bold mb-2">Ishonchingiz komilmi?</h3>
             <p className="text-gray-500 text-sm mb-6">O'quvchi o'chirilsa, uning barcha davomati va to'lovlari ham yo'qoladi.</p>
             <div className="flex gap-3">
                <button onClick={() => setShowDeleteConfirm(null)} className="flex-1 py-3 bg-gray-100 rounded-xl font-bold">Yo'q</button>
                <button onClick={() => { onDelete(showDeleteConfirm); setShowDeleteConfirm(null); }} className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold">Ha, o'chirilsin</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
