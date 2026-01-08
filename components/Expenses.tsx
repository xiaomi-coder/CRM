
import React, { useState } from 'react';
import { Expense } from '../types';
import { Plus, Trash2, Receipt, Calendar, DollarSign, Tag, X } from 'lucide-react';

interface ExpensesProps {
  expenses: Expense[];
  // centerId is omitted here as it's added by the parent component (App.tsx)
  onAdd: (expense: Omit<Expense, 'id' | 'centerId'>) => void;
  onDelete: (id: string) => void;
}

const Expenses: React.FC<ExpensesProps> = ({ expenses, onAdd, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    category: 'OTHER' as Expense['category']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setShowModal(false);
    setFormData({ title: '', amount: 0, date: new Date().toISOString().split('T')[0], category: 'OTHER' });
  };

  const categories: Record<string, string> = {
    RENT: 'Ijara',
    TAX: 'Soliqlar',
    ADVERTISING: 'Reklama',
    OTHER: 'Boshqa'
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="bg-white px-6 py-4 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-xs text-gray-400 font-bold uppercase">Jami xarajatlar</p>
          <h3 className="text-2xl font-black text-red-600">
            {expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()} so'm
          </h3>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <Plus size={20} />
          <span>Xarajat qo'shish</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-[10px] font-black uppercase tracking-widest">
              <th className="px-8 py-4">Nomi</th>
              <th className="px-8 py-4">Kategoriya</th>
              <th className="px-8 py-4">Sana</th>
              <th className="px-8 py-4 text-right">Summa</th>
              <th className="px-8 py-4 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {expenses.sort((a,b) => b.date.localeCompare(a.date)).map(exp => (
              <tr key={exp.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-8 py-5 font-bold text-gray-800">{exp.title}</td>
                <td className="px-8 py-5">
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">
                    {categories[exp.category]}
                  </span>
                </td>
                <td className="px-8 py-5 text-gray-500 text-sm">
                   <div className="flex items-center gap-2">
                     <Calendar size={14} />
                     {exp.date}
                   </div>
                </td>
                <td className="px-8 py-5 text-right font-black text-red-600">
                   -{exp.amount.toLocaleString()}
                </td>
                <td className="px-8 py-5 text-right">
                   <button onClick={() => onDelete(exp.id)} className="p-2 text-gray-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={18} />
                   </button>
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
              <h3 className="text-xl font-bold flex items-center gap-2">
                 <Receipt className="text-red-500" />
                 Xarajat kiritish
              </h3>
              <button onClick={() => setShowModal(false)}><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Xarajat nomi</label>
                <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Masalan: Ofis ijarasi" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Summa</label>
                  <input required type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.amount || ''} onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Sana</label>
                  <input required type="date" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Kategoriya</label>
                <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value as any})}>
                  {Object.entries(categories).map(([key, val]) => (
                    <option key={key} value={key}>{val}</option>
                  ))}
                </select>
              </div>

              <div className="pt-6 flex space-x-3">
                 <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl">Bekor qilish</button>
                 <button type="submit" className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl shadow-lg hover:bg-red-700 transition-all">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;
