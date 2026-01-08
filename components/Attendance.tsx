
import React, { useState } from 'react';
import { Group, Student, Attendance, AttendanceStatus, SystemSettings } from '../types';
import { Check, X, Clock, Send, MessageCircle } from 'lucide-react';
import { sendTelegramMessage } from '../services/telegramService';

interface AttendanceProps {
  groups: Group[];
  students: Student[];
  attendance: Attendance[];
  onSave: (att: Omit<Attendance, 'id' | 'centerId'>) => void;
  settings: SystemSettings;
}

const AttendanceManager: React.FC<AttendanceProps> = ({ groups, students, attendance, onSave, settings }) => {
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id || '');
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [sendingSms, setSendingSms] = useState<string | null>(null);

  const selectedGroup = groups.find(g => g.id === selectedGroupId);
  const groupStudents = students.filter(s => selectedGroup?.studentIds.includes(s.id));

  const getStatus = (studentId: string) => {
    return attendance.find(a => a.studentId === studentId && a.groupId === selectedGroupId && a.date === currentDate)?.status;
  };

  const setStatus = (studentId: string, status: AttendanceStatus) => {
    onSave({
      date: currentDate,
      studentId,
      groupId: selectedGroupId,
      status
    });
  };

  const handleSendSms = async (student: Student) => {
    const status = getStatus(student.id);
    if (!status) {
      alert("Avval davomatni belgilang!");
      return;
    }

    if (!settings.botToken) {
      alert("Sozlamalarda Telegram Bot Token kiritilmagan!");
      return;
    }

    if (!student.tgChatId) {
      alert(`Ota-ona hali botga ulanmagan. Ulanish kodi: ${student.tgConnectionCode}`);
      return;
    }

    setSendingSms(student.id);
    
    const statusText = status === AttendanceStatus.PRESENT ? "✅ darsga keldi" : 
                       status === AttendanceStatus.ABSENT ? "❌ darsga kelmadi" : "⏳ darsga kechikib keldi";
    
    const message = `<b>EduControl Xabarnomasi</b>\n\nFarzandingiz <b>${student.name}</b> bugun (${currentDate}) ${statusText}.\n\n<i>O'quv markazi: ${settings.centerName}</i>`;

    const success = await sendTelegramMessage(settings.botToken, student.tgChatId, message);
    
    if (success) {
      alert("Telegram orqali xabar yuborildi!");
    } else {
      alert("Xabar yuborishda xatolik yuz berdi. Bot tokenini tekshiring.");
    }
    
    setSendingSms(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center space-x-4">
          <select 
            value={selectedGroupId}
            onChange={(e) => setSelectedGroupId(e.target.value)}
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold text-gray-700"
          >
            {groups.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
          
          <div className="flex items-center bg-gray-100 rounded-xl p-1">
             <input 
              type="date" 
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="bg-transparent px-3 py-1 font-medium text-gray-700 focus:outline-none"
             />
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm font-medium">
           <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
             <div className="w-2 h-2 bg-green-500 rounded-full"></div>
             <span>Keldi</span>
           </div>
           <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
             <div className="w-2 h-2 bg-red-500 rounded-full"></div>
             <span>Kelmadi</span>
           </div>
           <div className="flex items-center space-x-2 text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
             <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
             <span>Kechikdi</span>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">O'quvchi</th>
              <th className="px-6 py-4 text-center">Davomat holati</th>
              <th className="px-6 py-4 text-right">Telegram</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {groupStudents.map(student => {
              const currentStatus = getStatus(student.id);
              return (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-800">{student.name}</div>
                    <div className="text-[10px] text-gray-400 font-medium">{student.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center space-x-3">
                      <button 
                        onClick={() => setStatus(student.id, AttendanceStatus.PRESENT)}
                        className={`p-2 rounded-xl transition-all duration-200 ${currentStatus === AttendanceStatus.PRESENT ? 'bg-green-500 text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-green-100 hover:text-green-500'}`}
                        title="Keldi"
                      >
                        <Check size={18} />
                      </button>
                      <button 
                        onClick={() => setStatus(student.id, AttendanceStatus.ABSENT)}
                        className={`p-2 rounded-xl transition-all duration-200 ${currentStatus === AttendanceStatus.ABSENT ? 'bg-red-500 text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-500'}`}
                        title="Kelmadi"
                      >
                        <X size={18} />
                      </button>
                      <button 
                        onClick={() => setStatus(student.id, AttendanceStatus.LATE)}
                        className={`p-2 rounded-xl transition-all duration-200 ${currentStatus === AttendanceStatus.LATE ? 'bg-yellow-500 text-white shadow-lg' : 'bg-gray-100 text-gray-400 hover:bg-yellow-100 hover:text-yellow-500'}`}
                        title="Kechikdi"
                      >
                        <Clock size={18} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleSendSms(student)}
                      disabled={!currentStatus || sendingSms === student.id}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        !currentStatus 
                          ? 'bg-gray-50 text-gray-300 cursor-not-allowed' 
                          : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white shadow-sm'
                      }`}
                    >
                      {sendingSms === student.id ? (
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Send size={16} />
                      )}
                      <span>Xabar</span>
                    </button>
                  </td>
                </tr>
              );
            })}
            {groupStudents.length === 0 && (
              <tr>
                <td colSpan={3} className="px-6 py-12 text-center text-gray-400 font-medium italic">
                  Guruhda o'quvchilar mavjud emas
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceManager;
