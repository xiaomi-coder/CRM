
import React, { useState } from 'react';
import { Lead, LeadStatus } from '../types';
import { Plus, MoreVertical, Phone, MessageSquare, ArrowRight, Trash2, Calendar, UserPlus, X } from 'lucide-react';

interface LeadsProps {
  leads: Lead[];
  // centerId is omitted here as it's added by the parent component (App.tsx)
  onAdd: (lead: Omit<Lead, 'id' | 'centerId'>) => void;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onDelete: (id: string) => void;
  onRegister: (lead: Lead) => void;
}

const Leads: React.FC<LeadsProps> = ({ leads, onAdd, onUpdateStatus, onDelete, onRegister }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', subject: '', note: '' });

  const columns: { status: LeadStatus; label: string; color: string }[] = [
    { status: LeadStatus.NEW, label: 'Yangi', color: 'bg-blue-500' },
    { status: LeadStatus.CONTACTED, label: 'Bog\'lanildi', color: 'bg-yellow-500' },
    { status: LeadStatus.TRIAL, label: 'Sinov darsi', color: 'bg-purple-500' },
    { status: LeadStatus.REGISTERED, label: 'O\'quvchi bo\'ldi', color: 'bg-emerald-500' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ ...formData, status: LeadStatus.NEW, createdAt: new Date().toISOString().split('T')[0] });
    setShowModal(false);
    setFormData({ name: '', phone: '', subject: '', note: '' });
  };

  return (
    <div className="space-y-6 h-full">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
           {columns.map(col => (
             <div key={col.status} className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${col.color}`}></div>
                <span className="text-xs font-bold text-gray-500 uppercase">{col.label}</span>
                <span className="bg-gray-50 px-2 py-0.5 rounded text-[10px] font-black text-indigo-600">
                  {leads.filter(l => l.status === col.status).length}
                </span>
             </div>
           ))}
        </div>
        <button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100">
          <Plus size={20}/> Yangi Lid
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {columns.map(col => (
          <div key={col.status} className="bg-gray-100/50 rounded-2xl p-4 min-h-[600px] flex flex-col gap-4 border border-dashed border-gray-200">
            <h4 className="font-black text-gray-400 text-[10px] uppercase tracking-widest px-2">{col.label}</h4>
            
            {leads.filter(l => l.status === col.status).map(lead => (
              <div key={lead.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-50 group hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-2">
                  <h5 className="font-bold text-gray-800">{lead.name}</h5>
                  <button onClick={() => onDelete(lead.id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14}/></button>
                </div>
                <div className="space-y-2 text-xs text-gray-500">
                  <div className="flex items-center gap-2 font-medium">
                    <Phone size={12} className="text-indigo-400" /> {lead.phone}
                  </div>
                  <div className="flex items-center gap-2 font-medium">
                    <Calendar size={12} className="text-indigo-400" /> {lead.createdAt}
                  </div>
                  <div className="bg-indigo-50 text-indigo-600 px-2 py-1 rounded-lg font-bold w-fit">
                    {lead.subject}
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
                   {col.status !== LeadStatus.REGISTERED && (
                     <button 
                        onClick={() => {
                          const nextStatuses = [LeadStatus.NEW, LeadStatus.CONTACTED, LeadStatus.TRIAL, LeadStatus.REGISTERED];
                          const nextIdx = nextStatuses.indexOf(col.status) + 1;
                          onUpdateStatus(lead.id, nextStatuses[nextIdx]);
                        }}
                        className="flex-1 bg-gray-50 hover:bg-indigo-50 text-indigo-600 py-2 rounded-lg text-[10px] font-black uppercase tracking-tighter flex items-center justify-center gap-1"
                      >
                        Keyingi <ArrowRight size={10}/>
                      </button>
                   )}
                   {col.status === LeadStatus.REGISTERED && (
                     <button 
                        onClick={() => onRegister(lead)}
                        className="flex-1 bg-emerald-500 text-white py-2 rounded-lg text-[10px] font-black uppercase flex items-center justify-center gap-1"
                      >
                        <UserPlus size={10}/> O'quvchiga qo'shish
                      </button>
                   )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Yangi qiziqish (Lid)</h3>
              <button onClick={() => setShowModal(false)}><X size={24}/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">F.I.SH</label>
                <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Ali Valiyev" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Telefon</label>
                <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+998" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Fan / Kurs</label>
                <input required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} placeholder="Matematika" />
              </div>
              <div className="pt-4 flex gap-3">
                 <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 font-bold text-gray-500">Bekor qilish</button>
                 <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg">Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Leads;
