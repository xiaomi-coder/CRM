
import React, { useState, useMemo } from 'react';
/* Fix: Renamed imported Loader2 to LucideLoader2 to avoid conflict with local Loader2 component */
import { Users, BookOpen, CreditCard, Activity, Sparkles, Loader2 as LucideLoader2, BrainCircuit, Target, TrendingUp, Wallet, Receipt } from 'lucide-react';
import { Student, Group, Payment, Attendance, User, UserRole, Expense, Lead, LeadStatus } from '../types';
import { analyzeDataWithAI } from '../services/geminiService';

interface DashboardProps {
  students: Student[];
  groups: Group[];
  payments: Payment[];
  attendance: Attendance[];
  user: User;
  expenses: Expense[];
  users: User[];
  leads?: Lead[];
}

const Dashboard: React.FC<DashboardProps> = ({ students, groups, payments, attendance, user, expenses, users, leads = [] }) => {
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const isDirector = user.role === UserRole.DIRECTOR;

  const stats = useMemo(() => {
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const totalSalaries = totalRevenue * 0.4;
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const netProfit = totalRevenue - totalSalaries - totalExpenses;
    
    const newLeadsCount = leads.filter(l => l.status === LeadStatus.NEW).length;
    const conversionRate = leads.length > 0 ? (leads.filter(l => l.status === LeadStatus.REGISTERED).length / leads.length * 100).toFixed(1) : 0;

    return { totalRevenue, totalExpenses, netProfit, newLeadsCount, conversionRate };
  }, [payments, expenses, leads]);

  const handleAiAnalysis = async () => {
    setLoadingAi(true);
    const report = await analyzeDataWithAI(students, payments, groups, attendance);
    setAiReport(report);
    setLoadingAi(false);
  };

  return (
    <div className="space-y-6">
      <div className={`grid grid-cols-1 md:grid-cols-2 ${isDirector ? 'lg:grid-cols-4' : 'lg:grid-cols-2'} gap-6`}>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="bg-blue-500 p-3 rounded-xl text-white shadow-lg shadow-blue-100"><Users size={24} /></div>
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">O'quvchilar</p>
            <h3 className="text-xl font-black text-gray-800">{students.length}</h3>
          </div>
        </div>

        {isDirector ? (
          <>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className="bg-orange-500 p-3 rounded-xl text-white shadow-lg shadow-orange-100"><Target size={24} /></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Yangi Lidlar</p>
                <h3 className="text-xl font-black text-gray-800">{stats.newLeadsCount}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className="bg-emerald-500 p-3 rounded-xl text-white shadow-lg shadow-emerald-100"><Wallet size={24} /></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sof foyda</p>
                <h3 className="text-xl font-black text-emerald-600">{stats.netProfit.toLocaleString()}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
              <div className="bg-indigo-600 p-3 rounded-xl text-white shadow-lg shadow-indigo-100"><Activity size={24} /></div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Konversiya</p>
                <h3 className="text-xl font-black text-gray-800">{stats.conversionRate}%</h3>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="bg-purple-500 p-3 rounded-xl text-white shadow-lg shadow-purple-100"><BookOpen size={24} /></div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Guruhlarim</p>
              <h3 className="text-xl font-black text-gray-800">{groups.length} ta</h3>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
             <div className="flex-1 text-center md:text-left">
                <h4 className="text-lg font-black text-gray-800 mb-2">Salom, {user.name}!</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                   Bugun markazingizda {students.length} ta faol o'quvchi mavjud. 
                   {isDirector ? " Moliyaviy va marketing ko'rsatkichlarini kuzatib boring." : " Guruhlaringizdagi davomatni belgilashni unutmang."}
                </p>
             </div>
             {isDirector && (
               <div className="w-full md:w-auto grid grid-cols-2 gap-4">
                  <div className="bg-indigo-50 p-4 rounded-2xl text-center">
                     <p className="text-[10px] font-black text-indigo-400 uppercase">Tushum</p>
                     <p className="text-sm font-black text-indigo-700">{stats.totalRevenue.toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-2xl text-center">
                     <p className="text-[10px] font-black text-red-400 uppercase">Xarajat</p>
                     <p className="text-sm font-black text-red-700">{stats.totalExpenses.toLocaleString()}</p>
                  </div>
               </div>
             )}
          </div>

          <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
             <div className="bg-indigo-50 p-6 rounded-full text-indigo-600 inline-flex mb-6"><BrainCircuit size={48}/></div>
             <h3 className="text-xl font-bold text-gray-800">Ishga tayyormisiz?</h3>
             <p className="text-gray-400 mt-2 max-w-sm mx-auto">
               Yangi o'quvchilarni lidlar ro'yxatidan qabul qiling va guruhlarga taqsimlang.
             </p>
          </div>
        </div>

        {isDirector && (
          <div className="bg-indigo-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden flex flex-col min-h-[400px]">
             <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={120}/></div>
             <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-6"><Sparkles size={20} className="text-indigo-300"/> Gemini AI Tahlil</h3>
                <p className="text-indigo-200 text-sm mb-8 leading-relaxed italic">
                  "Hozirgi konversiyangiz {stats.conversionRate}% ni tashkil etmoqda. Bu yaxshi natija! Ko'proq tushum olish uchun trial darslar sonini oshiring."
                </p>
                
                {aiReport ? (
                  <div className="bg-white/10 rounded-2xl p-4 text-xs italic leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar">
                    {aiReport}
                  </div>
                ) : (
                  <button 
                    onClick={handleAiAnalysis} 
                    disabled={loadingAi} 
                    className="mt-auto w-full bg-white text-indigo-950 font-black py-4 rounded-2xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loadingAi ? <Loader2 className="animate-spin"/> : 'Tizimni tahlil qilish'}
                  </button>
                )}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* Fix: Component remains but use the previously renamed import if needed. 
   Currently, it defines the UI for the spinner to avoid conflict with 'lucide-react' Loader2. */
const Loader2 = ({ className }: { className?: string }) => <div className={`w-5 h-5 border-2 border-indigo-950 border-t-transparent rounded-full animate-spin ${className}`}></div>;

export default Dashboard;
