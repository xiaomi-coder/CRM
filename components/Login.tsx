
import React, { useState } from 'react';
import { Lock, User as UserIcon, BrainCircuit, PhoneCall, Globe, MessageCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, pass: string) => void;
  error?: string;
}

const Login: React.FC<LoginProps> = ({ onLogin, error }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Kichik kechikish effekt berish uchun
    setTimeout(() => {
      onLogin(username, password);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Animatsiyali fon elementlari */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="bg-white/95 backdrop-blur-2xl w-full max-w-md rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden relative z-10 border border-white/20">
        <div className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-700 p-12 text-center text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="grid grid-cols-6 gap-2 p-4">
                {[...Array(24)].map((_, i) => <div key={i} className="w-1 h-1 bg-white rounded-full"></div>)}
             </div>
          </div>
          <div className="inline-flex p-5 bg-white/10 rounded-[2rem] mb-6 backdrop-blur-xl border border-white/20 shadow-inner group transition-transform hover:scale-110">
            <BrainCircuit size={54} className="group-hover:rotate-12 transition-transform" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter italic mb-1">EduControl</h1>
          <p className="text-indigo-100/70 text-xs font-bold uppercase tracking-[0.3em]">Smart CRM Solutions</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-10 space-y-7">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-[11px] font-black border border-red-100 flex items-center gap-3 animate-shake">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
              {error}
            </div>
          )}
          
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] ml-2">Tizim Logini</label>
              <div className="relative group">
                <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                <input
                  type="text"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50/50 border border-gray-100 rounded-[1.5rem] focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-200 outline-none transition-all font-bold text-gray-700 text-lg shadow-sm"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.25em] ml-2">Maxfiy Parol</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                <input
                  type="password"
                  className="w-full pl-14 pr-6 py-5 bg-gray-50/50 border border-gray-100 rounded-[1.5rem] focus:ring-4 focus:ring-indigo-500/10 focus:bg-white focus:border-indigo-200 outline-none transition-all font-bold text-gray-700 text-lg shadow-sm"
                  placeholder="••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-indigo-200 hover:shadow-indigo-300 active:scale-[0.97] transition-all flex items-center justify-center gap-3 text-lg"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>TIZIMGA KIRISH <Globe size={20} /></>
            )}
          </button>

          <div className="pt-6 border-t border-gray-50">
            <p className="text-gray-400 text-[10px] font-black uppercase text-center mb-4 tracking-widest">Litsenziya sotib olish</p>
            <div className="grid grid-cols-2 gap-3">
              <a 
                href="tel:+998906127171" 
                className="flex items-center justify-center gap-2 bg-emerald-50 text-emerald-700 p-4 rounded-2xl font-black text-[10px] hover:bg-emerald-100 transition-all border border-emerald-100 shadow-sm"
              >
                <PhoneCall size={14} /> QO'NG'IROQ
              </a>
              <a 
                href="https://t.me/Bakoev_71" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-blue-50 text-blue-700 p-4 rounded-2xl font-black text-[10px] hover:bg-blue-100 transition-all border border-blue-100 shadow-sm"
              >
                <MessageCircle size={14} /> TELEGRAM
              </a>
            </div>
          </div>
        </form>
        
        <div className="p-8 text-center border-t border-gray-50 bg-gray-50/30">
          <p className="text-[9px] text-gray-400 uppercase tracking-[0.4em] font-black italic">EduControl Enterprise v3.5 • Developed by Bakoev</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
