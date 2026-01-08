
import React, { useState } from 'react';
import { Payment, Student, SystemSettings } from '../types';
import { CreditCard, DollarSign, ArrowUpRight, Plus, Search, Calendar, AlertCircle } from 'lucide-react';
import { sendTelegramMessage } from '../services/telegramService';

interface PaymentsProps {
  payments: Payment[];
  students: Student[];
  onAdd: (payment: Omit<Payment, 'id' | 'centerId'>, nextPaymentDate?: string) => void;
  settings: SystemSettings;
}

const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 
  'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
];

const Payments: React.FC<PaymentsProps> = ({ payments, students, onAdd, settings }) => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const currentMonthName = MONTHS[new Date().getMonth()];

  const [newPayment, setNewPayment] = useState<{
    studentId: string;
    amount: number;
    type: Payment['type'];
    forMonth: string;
    date: string;
    nextPaymentDate: string;
  }>({
    studentId: '',
    amount: 0,
    type: 'CASH',
    forMonth: currentMonthName,
    date: new Date().toISOString().split('T')[0],
    nextPaymentDate: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0]
  });

  const getStudentName = (id: string) => students.find(s => s.id === id)?.name || 'Noma\'lum';

  const handleSave = async () => {
    if (!newPayment.studentId || newPayment.amount <= 0) return;
    
    setLoading(true);
    
    onAdd({
      studentId: newPayment.studentId,
      amount: newPayment.amount,
      type: newPayment.type,
      forMonth: newPayment.forMonth,
      date: newPayment.date
    }, newPayment.nextPaymentDate);

    // Telegram orqali xabar yuborish
    if (settings.notifyPayment && settings.botToken) {
      const student = students.find(s => s.id === newPayment.studentId);
      if (student && student.tgChatId) {
        const message = `<b>To'lov qabul qilindi!</b>\n\nO'quvchi: <b>${student.name}</b>\nSumma: <b>${newPayment.amount.toLocaleString()} so'm</b>\nMaqsad: ${newPayment.forMonth} oyi uchun\nKeyingi to'lov: ${newPayment.nextPaymentDate}\n\n<i>Rahmat! ${settings.centerName}</i>`;
        await sendTelegramMessage(settings.botToken, student.tgChatId, message);
      }
    }

    setLoading(false);
    setShowModal(false);
    setNewPayment({
      studentId: '',
      amount: 0,
      type: 'CASH',
      forMonth: currentMonthName,
      date: new Date().toISOString().split('T')[0],
      nextPaymentDate: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-3">
              <div className="bg-green-50 text-green-600 p-2 rounded-lg">
                <DollarSign size={18}/>
              </div>
              <div>
                 <p className="text-xs text-gray-500 uppercase font-bold">Naqd</p>
                 <p className="font-bold">{(payments.filter(p => p.type === 'CASH').reduce((sum, p) => sum + p.amount, 0)).toLocaleString()} so'm</p>
              </div>
           </div>
           <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center space-x-3">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                <CreditCard size={18}/>
              </div>
              <div>
                 <p className="text-xs text-gray-500 uppercase font-bold">Karta</p>
                 <p className="font-bold">{(payments.filter(p => p.type !== 'CASH').reduce((sum, p) => sum + p.amount, 0)).toLocaleString()} so'm</p>
              </div>
           </div>
           <button 
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 text-white p-4 rounded-xl shadow-md font-bold flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-colors"
           >
             <Plus size={20}/>
             <span>To'lov qabul qilish</span>
           </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-800">So'nggi to'lovlar</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
            <input className="bg-gray-50 border-none rounded-lg pl-9 pr-4 py-2 text-sm focus:ring-1 focus:ring-indigo-500" placeholder="Qidirish..."/>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">O'quvchi</th>
                <th className="px-6 py-4">To'lov sanasi</th>
                <th className="px-6 py-4">Oy</th>
                <th className="px-6 py-4">Summa</th>
                <th className="px-6 py-4">Turi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {payments.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(payment => (
                <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-800">{getStudentName(payment.studentId)}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">
                    {payment.date}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2 text-indigo-600 font-semibold bg-indigo-50 px-2 py-1 rounded-lg w-fit text-xs">
                      <Calendar size={12} />
                      <span>{payment.forMonth}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-green-600">+{payment.amount.toLocaleString()} so'm</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${payment.type === 'CASH' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'}`}>
                      {payment.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
              <h3 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                <DollarSign className="text-indigo-600" />
                To'lov qabul qilish
              </h3>
              <div className="space-y-4">
                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">O'quvchini tanlang</label>
                   <select 
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                    value={newPayment.studentId}
                    onChange={(e) => setNewPayment({...newPayment, studentId: e.target.value})}
                   >
                     <option value="">O'quvchini tanlang...</option>
                     {students.map(s => <option key={s.id} value={s.id}>{s.name} (Keyingi to'lovi: {s.nextPaymentDate || 'Belgilanmagan'})</option>)}
                   </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Summa</label>
                    <input type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={newPayment.amount || ''} onChange={(e) => setNewPayment({...newPayment, amount: Number(e.target.value)})} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Qaysi oy uchun</label>
                    <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={newPayment.forMonth} onChange={(e) => setNewPayment({...newPayment, forMonth: e.target.value})}>
                      {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">To'lov sanasi</label>
                    <input type="date" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={newPayment.date} onChange={(e) => setNewPayment({...newPayment, date: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Keyingi to'lov muddati</label>
                    <input type="date" className="w-full px-4 py-2 bg-indigo-50 border border-indigo-200 rounded-xl outline-none text-indigo-700 font-bold" value={newPayment.nextPaymentDate} onChange={(e) => setNewPayment({...newPayment, nextPaymentDate: e.target.value})} />
                  </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-gray-500 uppercase mb-1">To'lov turi</label>
                   <div className="flex bg-gray-100 p-1 rounded-xl">
                      <button onClick={() => setNewPayment({...newPayment, type: 'CASH'})} className={`flex-1 py-2 rounded-lg font-bold text-xs ${newPayment.type === 'CASH' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'}`}>Naqd</button>
                      <button onClick={() => setNewPayment({...newPayment, type: 'CARD'})} className={`flex-1 py-2 rounded-lg font-bold text-xs ${newPayment.type === 'CARD' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500'}`}>Karta / O'tkazma</button>
                   </div>
                </div>
              </div>
              <div className="mt-8 flex space-x-3">
                 <button onClick={() => setShowModal(false)} className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl">Bekor qilish</button>
                 <button 
                  onClick={handleSave} 
                  disabled={loading}
                  className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 disabled:opacity-50"
                 >
                   {loading ? "Yuborilmoqda..." : "Saqlash"}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
