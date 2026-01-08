
import React from 'react';
import { SystemSettings } from '../types';
import { Building2, MapPin, Phone, MessageSquare, Bell, CreditCard, Save } from 'lucide-react';

interface SettingsProps {
  settings: SystemSettings;
  onSave: (settings: SystemSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onSave }) => {
  const [formData, setFormData] = React.useState(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    alert('Sozlamalar saqlandi!');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Markaz Profili */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Building2 className="text-indigo-600" /> Markaz profili
          </h3>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Markaz nomi</label>
            <input 
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
              value={formData.centerName}
              onChange={e => setFormData({...formData, centerName: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Manzil</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Telefon</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>
        </div>

        {/* Telegram Bot Sozlamalari */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <MessageSquare className="text-blue-500" /> Telegram Bot
          </h3>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Bot Token (API)</label>
            <input 
              type="password"
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
              value={formData.botToken}
              onChange={e => setFormData({...formData, botToken: e.target.value})}
              placeholder="123456:ABC-DEF..."
            />
          </div>
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Davomat bildirishnomalari</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={formData.notifyAttendance} onChange={e => setFormData({...formData, notifyAttendance: e.target.checked})} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">To'lov bildirishnomalari</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={formData.notifyPayment} onChange={e => setFormData({...formData, notifyPayment: e.target.checked})} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Moliya va Foizlar */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <CreditCard className="text-emerald-500" /> Moliya
          </h3>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Standart o'qituvchi foizi (%)</label>
            <input 
              type="number"
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
              value={formData.standardTeacherPercentage}
              onChange={e => setFormData({...formData, standardTeacherPercentage: Number(e.target.value)})}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          type="submit"
          className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <Save size={20} /> Sozlamalarni saqlash
        </button>
      </div>
    </form>
  );
};

export default Settings;
