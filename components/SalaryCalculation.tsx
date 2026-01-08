
import React, { useState, useMemo, useEffect } from 'react';
import { User, Group, Payment, Student, UserRole } from '../types';
import { Calculator, User as UserIcon, Calendar, Percent, TrendingUp, DollarSign, BookOpen, Lock } from 'lucide-react';

interface SalaryCalculationProps {
  users: User[];
  groups: Group[];
  payments: Payment[];
  students: Student[];
  currentUser: User;
}

const MONTHS = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 
  'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
];

const SalaryCalculation: React.FC<SalaryCalculationProps> = ({ users, groups, payments, students, currentUser }) => {
  const isDirector = currentUser.role === UserRole.DIRECTOR;
  const [selectedTeacherId, setSelectedTeacherId] = useState(isDirector ? '' : currentUser.id);
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[new Date().getMonth()]);
  
  const [percentage, setPercentage] = useState(40);

  useEffect(() => {
    if (!isDirector) {
      setSelectedTeacherId(currentUser.id);
      setPercentage(currentUser.salaryPercentage || 40);
    }
  }, [currentUser, isDirector]);

  const teachers = users.filter(u => u.role === UserRole.TEACHER);

  const calculation = useMemo(() => {
    if (!selectedTeacherId) return null;

    const teacher = users.find(u => u.id === selectedTeacherId);
    if (!teacher) return null;

    const currentPercentage = isDirector ? percentage : (teacher.salaryPercentage || 40);

    // O'qituvchini guruhlar bilan bog'lash: nomi yoki ID bo'yicha
    const teacherGroups = groups.filter(g => g.teacher === teacher.name);
    const studentIdsInGroups = new Set(teacherGroups.flatMap(g => g.studentIds));

    const groupPayments = payments.filter(p => 
      studentIdsInGroups.has(p.studentId) && 
      p.forMonth === selectedMonth
    );

    const totalRevenue = groupPayments.reduce((sum, p) => sum + p.amount, 0);
    const teacherSalary = (totalRevenue * currentPercentage) / 100;

    return {
      teacherName: teacher.name,
      groupsCount: teacherGroups.length,
      studentsCount: studentIdsInGroups.size,
      totalRevenue,
      teacherSalary,
      currentPercentage,
      groupDetails: teacherGroups.map(g => {
        const groupStudentIds = new Set(g.studentIds);
        const groupRev = payments
          .filter(p => groupStudentIds.has(p.studentId) && p.forMonth === selectedMonth)
          .reduce((sum, p) => sum + p.amount, 0);
        return {
          name: g.name,
          subject: g.subject,
          revenue: groupRev,
          share: (groupRev * currentPercentage) / 100
        };
      })
    };
  }, [selectedTeacherId, selectedMonth, percentage, users, groups, payments, isDirector]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-end">
        {isDirector && (
          <div className="flex-1 space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">O'qituvchini tanlang</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400" size={18} />
              <select 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                value={selectedTeacherId}
                onChange={(e) => {
                  const uid = e.target.value;
                  setSelectedTeacherId(uid);
                  const u = users.find(x => x.id === uid);
                  if (u?.salaryPercentage) setPercentage(u.salaryPercentage);
                }}
              >
                <option value="">O'qituvchini tanlang...</option>
                {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>
        )}

        <div className="w-full md:w-48 space-y-2">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Hisob oyini tanlang</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400" size={18} />
            <select 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              {MONTHS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>

        {isDirector && (
          <div className="w-full md:w-32 space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Ulush (%)</label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400" size={18} />
              <input 
                type="number"
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                value={percentage}
                onChange={(e) => setPercentage(Number(e.target.value))}
              />
            </div>
          </div>
        )}
      </div>

      {calculation ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Calculator size={120} />
               </div>
               <div className="relative z-10">
                  <p className="text-indigo-100 text-sm font-bold uppercase tracking-widest mb-2">Shaxsiy hisob-kitob</p>
                  <h4 className="text-2xl font-black mb-6">{calculation.teacherName}</h4>
                  
                  <div className="space-y-4">
                     <div className="bg-white/10 p-4 rounded-2xl border border-white/10 flex justify-between items-center">
                        <div>
                           <p className="text-xs text-indigo-200 mb-1">Jami tushum ({selectedMonth})</p>
                           <p className="text-xl font-bold">{calculation.totalRevenue.toLocaleString()} so'm</p>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] text-indigo-200 uppercase font-black">Ulush</p>
                           <p className="text-lg font-black">{calculation.currentPercentage}%</p>
                        </div>
                     </div>
                     <div className="bg-white p-6 rounded-2xl text-indigo-900 shadow-inner">
                        <p className="text-xs font-black text-indigo-400 uppercase mb-1">Sizning maoshingiz</p>
                        <p className="text-3xl font-black">{calculation.teacherSalary.toLocaleString()} so'm</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
               <div className="flex items-center space-x-3 text-gray-400">
                  <BookOpen size={20} />
                  <span className="text-sm font-bold">Faoliyat ko'rsatkichi</span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                     <p className="text-xs text-gray-400 font-bold uppercase mb-1">Guruhlar</p>
                     <p className="text-xl font-black text-indigo-600">{calculation.groupsCount}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                     <p className="text-xs text-gray-400 font-bold uppercase mb-1">O'quvchilar</p>
                     <p className="text-xl font-black text-indigo-600">{calculation.studentsCount}</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden h-full">
              <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-black text-gray-800 flex items-center gap-2 uppercase tracking-tighter">
                  <TrendingUp className="text-indigo-600" size={20} />
                  Guruhlar bo'yicha tushum
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                      <th className="px-8 py-4">Guruh</th>
                      <th className="px-8 py-4 text-right">To'lovlar</th>
                      <th className="px-8 py-4 text-right">Sizning ulushingiz</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {calculation.groupDetails.map((group, idx) => (
                      <tr key={idx} className="hover:bg-indigo-50/30 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="font-bold text-gray-800">{group.name}</div>
                          <div className="text-xs text-indigo-500 font-medium">{group.subject}</div>
                        </td>
                        <td className="px-8 py-5 text-right font-medium text-gray-600">
                          {group.revenue.toLocaleString()} so'm
                        </td>
                        <td className="px-8 py-5 text-right">
                          <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-black">
                            +{group.share.toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-indigo-50/50">
                    <tr>
                      <td className="px-8 py-4 font-black text-indigo-900 text-sm">JAMI:</td>
                      <td className="px-8 py-4 text-right font-black text-gray-900 text-sm">{calculation.totalRevenue.toLocaleString()}</td>
                      <td className="px-8 py-4 text-right font-black text-indigo-700 text-sm">{calculation.teacherSalary.toLocaleString()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-20 rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
           <div className="bg-indigo-50 p-6 rounded-full text-indigo-300 mb-6">
              <Calculator size={48} />
           </div>
           <h3 className="text-xl font-bold text-gray-800">Oylikni ko'rish</h3>
           <p className="text-gray-400 max-w-sm mt-2 font-medium">
             {isDirector ? "Hisoblash uchun o'qituvchini tanlang." : "Hisobot oyini tanlang."}
           </p>
        </div>
      )}
    </div>
  );
};

export default SalaryCalculation;
