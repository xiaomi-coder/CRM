
import React from 'react';
import { Student } from '../types';
import { Trophy, Star, TrendingUp, Medal, Sparkles, ShoppingBag } from 'lucide-react';

interface GamificationProps {
  students: Student[];
}

const Gamification: React.FC<GamificationProps> = ({ students }) => {
  const topStudents = [...students].sort((a, b) => b.coins - a.coins).slice(0, 10);

  const rewards = [
    { name: 'Oltin Ruchka', cost: 100, icon: Sparkles },
    { name: 'EduControl Futbolka', cost: 500, icon: ShoppingBag },
    { name: 'Kursga 10% Chegirma', cost: 1000, icon: Star },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 bg-indigo-600 text-white flex justify-between items-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10"><Trophy size={120}/></div>
             <div className="relative z-10">
                <h3 className="text-2xl font-black mb-2">Eng faol o'quvchilar</h3>
                <p className="text-indigo-100 text-sm">Tangalar yig'ing va sovrinlarga ega bo'ling!</p>
             </div>
          </div>
          
          <div className="p-4 divide-y divide-gray-50">
            {topStudents.map((student, idx) => (
              <div key={student.id} className="flex items-center justify-between p-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                    idx === 0 ? 'bg-yellow-100 text-yellow-600 border border-yellow-200' : 
                    idx === 1 ? 'bg-gray-100 text-gray-600' :
                    idx === 2 ? 'bg-orange-100 text-orange-600' : 'text-gray-400'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800">{student.name}</h5>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">O'quvchi</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <div className="bg-amber-50 px-4 py-2 rounded-2xl border border-amber-100 flex items-center gap-2">
                      <Star size={16} className="text-amber-500 fill-amber-500" />
                      <span className="font-black text-amber-700">{student.coins}</span>
                   </div>
                </div>
              </div>
            ))}
            {topStudents.length === 0 && (
              <div className="p-20 text-center text-gray-400 font-medium italic">O'quvchilar hali tangalar yig'ishmadi.</div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
           <h3 className="font-black text-gray-800 flex items-center gap-2 uppercase tracking-tighter mb-6">
             <ShoppingBag className="text-indigo-600" /> EduMarket
           </h3>
           <div className="space-y-4">
              {rewards.map(reward => (
                <div key={reward.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-white rounded-xl shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <reward.icon size={20} />
                     </div>
                     <div>
                        <p className="text-sm font-bold text-gray-800">{reward.name}</p>
                        <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">{reward.cost} EduCoins</p>
                     </div>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-xl shadow-emerald-100">
           <h4 className="font-black text-lg mb-2">Qanday yig'iladi?</h4>
           <ul className="text-xs space-y-3 text-emerald-100 font-medium">
              <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 bg-white rounded-full shrink-0"></div> Darsga kelish: +5 tanga</li>
              <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 bg-white rounded-full shrink-0"></div> Uyga vazifa: +10 tanga</li>
              <li className="flex items-start gap-2"><div className="mt-1 w-1.5 h-1.5 bg-white rounded-full shrink-0"></div> Imtihon (100 ball): +50 tanga</li>
           </ul>
        </div>
      </div>
    </div>
  );
};

export default Gamification;
