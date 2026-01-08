
import React, { useState } from 'react';
import { Group, Student, UserRole, User } from '../types';
import { Plus, Users, BookOpen, Clock, Calendar, UserPlus, X, Search, Trash2, Edit2, ChevronDown, ChevronUp, User as UserIcon } from 'lucide-react';

interface GroupsProps {
  groups: Group[];
  students: Student[];
  users: User[];
  user: User;
  onAddGroup: (group: Omit<Group, 'id' | 'centerId'>) => void;
  onUpdateGroup: (id: string, data: Partial<Group>) => void;
  onAssignStudent: (groupId: string, studentId: string) => void;
  onRemoveStudent: (groupId: string, studentId: string) => void;
}

const Groups: React.FC<GroupsProps> = ({ groups, students, users, user, onAddGroup, onUpdateGroup, onAssignStudent, onRemoveStudent }) => {
  const [showAddGroupModal, setShowAddGroupModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState<string | null>(null);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(null);
  const [assignSearch, setAssignSearch] = useState('');
  
  const teachersList = users.filter(u => u.role === UserRole.TEACHER);

  const [newGroup, setNewGroup] = useState({
    name: '',
    teacher: 'Tayinlanmagan',
    subject: '',
    days: [] as string[],
    time: '',
    fee: 0
  });

  const isDirector = user.role === UserRole.DIRECTOR;

  const handleAddGroupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddGroup({ ...newGroup, studentIds: [] });
    setShowAddGroupModal(false);
    setNewGroup({ name: '', teacher: 'Tayinlanmagan', subject: '', days: [], time: '', fee: 0 });
  };

  const toggleDay = (day: string) => {
    setNewGroup(prev => ({
      ...prev,
      days: prev.days.includes(day) ? prev.days.filter(d => d !== day) : [...prev.days, day]
    }));
  };

  const getStudentById = (id: string) => students.find(s => s.id === id);

  // Guruhga biriktirilgan haqiqiy o'qituvchini users ro'yxatidan topish
  const getGroupTeacher = (groupId: string) => {
    const assignedTeacher = users.find(u => u.groupIds?.includes(groupId));
    return assignedTeacher ? assignedTeacher.name : 'Tayinlanmagan';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">O'quv guruhlari</h3>
        {isDirector && (
          <button 
            onClick={() => setShowAddGroupModal(true)}
            className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
          >
            <Plus size={20} />
            <span>Yangi guruh ochish</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map(group => {
          const currentTeacherName = getGroupTeacher(group.id);
          
          return (
            <div key={group.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <BookOpen size={60} />
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-gray-800">{group.name}</h4>
                  <p className="text-indigo-600 font-bold text-sm uppercase tracking-wide">{group.subject}</p>
                </div>
                <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-black">{group.time}</span>
              </div>

              <div className="space-y-3 mb-6 relative z-10 flex-1">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-medium">O'qituvchi:</span>
                    <span className={`font-bold flex items-center gap-2 ${currentTeacherName === 'Tayinlanmagan' ? 'text-gray-400 italic' : 'text-indigo-600'}`}>
                      <UserIcon size={14} />
                      {currentTeacherName}
                    </span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-medium flex items-center gap-1">
                      <Calendar size={14}/> Kunlar:
                    </span>
                    <span className="font-bold text-gray-700">{group.days.join(', ')}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-gray-400 font-medium flex items-center gap-1">
                      <Users size={14}/> O'quvchilar:
                    </span>
                    <button 
                      onClick={() => setExpandedGroupId(expandedGroupId === group.id ? null : group.id)}
                      className="bg-indigo-100 px-2 py-0.5 rounded text-indigo-700 font-bold flex items-center gap-1 hover:bg-indigo-200 transition-colors"
                    >
                      {group.studentIds.length} ta
                      {expandedGroupId === group.id ? <ChevronUp size={12}/> : <ChevronDown size={12}/>}
                    </button>
                 </div>
              </div>

              {expandedGroupId === group.id && (
                <div className="mb-4 bg-gray-50 rounded-xl p-3 max-h-[200px] overflow-y-auto animate-in slide-in-from-top-2 duration-200 border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase mb-2">Guruhdagilar</p>
                  <div className="space-y-1">
                    {group.studentIds.map(sid => {
                      const s = getStudentById(sid);
                      return (
                        <div key={sid} className="flex justify-between items-center p-2 bg-white rounded-lg text-xs border border-gray-100 group">
                          <span className="font-bold text-gray-700">{s?.name || 'O\'chirilgan'}</span>
                          {isDirector && (
                            <button 
                              onClick={() => onRemoveStudent(group.id, sid)}
                              className="text-red-300 hover:text-red-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Guruhdan chiqarish"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {group.studentIds.length === 0 && <p className="text-center text-gray-400 text-xs py-4">Guruhda o'quvchi yo'q</p>}
                  </div>
                </div>
              )}

              {isDirector && (
                <button 
                  onClick={() => setShowAssignModal(group.id)}
                  className="w-full py-3 bg-indigo-50 text-indigo-700 font-bold rounded-xl hover:bg-indigo-600 hover:text-white transition-all border border-indigo-100 flex items-center justify-center gap-2"
                >
                  <UserPlus size={18} />
                  O'quvchi qo'shish
                </button>
              )}
            </div>
          );
        })}
      </div>

      {showAddGroupModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold">Yangi guruh ochish</h3>
              <button onClick={() => setShowAddGroupModal(false)} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddGroupSubmit} className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">Guruh nomi</label>
                  <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="IELTS Expert" value={newGroup.name} onChange={(e) => setNewGroup({...newGroup, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">Fan</label>
                  <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="Ingliz tili" value={newGroup.subject} onChange={(e) => setNewGroup({...newGroup, subject: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">Vaqti</label>
                  <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="14:00" value={newGroup.time} onChange={(e) => setNewGroup({...newGroup, time: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-600 mb-1">Narxi</label>
                  <input required type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="500000" value={newGroup.fee || ''} onChange={(e) => setNewGroup({...newGroup, fee: Number(e.target.value)})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-2">Kunlar</label>
                <div className="flex flex-wrap gap-2">
                  {['Du', 'Se', 'Chor', 'Pay', 'Jum', 'Shan'].map(day => (
                    <button key={day} type="button" onClick={() => toggleDay(day)} className={`px-4 py-2 rounded-xl border font-bold ${newGroup.days.includes(day) ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-500'}`}>{day}</button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t">
                <button type="button" onClick={() => setShowAddGroupModal(false)} className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl">Bekor qilish</button>
                <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all">Guruhni ochish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDirector && showAssignModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">O'quvchini qo'shish</h3>
                <p className="text-xs text-indigo-100">Tanlangan guruhga biriktirish</p>
              </div>
              <button onClick={() => setShowAssignModal(null)} className="hover:bg-white/20 p-2 rounded-full"><X size={24} /></button>
            </div>
            
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="Qidirish..." value={assignSearch} onChange={(e) => setAssignSearch(e.target.value)} />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {students
                .filter(s => s.name.toLowerCase().includes(assignSearch.toLowerCase()))
                .filter(s => !groups.find(g => g.id === showAssignModal)?.studentIds.includes(s.id))
                .map(student => (
                  <button key={student.id} onClick={() => { onAssignStudent(showAssignModal, student.id); setShowAssignModal(null); }} className="w-full text-left p-4 hover:bg-indigo-50 rounded-2xl flex justify-between items-center group transition-all">
                    <div>
                      <div className="font-bold text-gray-800">{student.name}</div>
                      <div className="text-xs text-gray-500">{student.phone}</div>
                    </div>
                    <UserPlus className="text-gray-300 group-hover:text-indigo-600" size={20} />
                  </button>
                ))}
              {students.length === 0 && <div className="p-8 text-center text-gray-400">O'quvchilar mavjud emas</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;
