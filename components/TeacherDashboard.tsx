
import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, Reflection } from '../types';
import { MOCK_STUDENTS } from '../constants';
import { dataService } from '../services/dataService';
import GrowthCurve from './GrowthCurve';

interface TeacherDashboardProps {
  user: UserProfile;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user }) => {
  const [allReflections, setAllReflections] = useState<Reflection[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string>(MOCK_STUDENTS[0].id);
  const [activeTab, setActiveTab] = useState('My Students');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [isUpdating, setIsUpdating] = useState(false);
  const [liveClassCode] = useState('HARMONY-24'); // Fixed for demo, but could be dynamic

  // Live Sync Logic: Listen for any changes across the datastore
  useEffect(() => {
    const loadData = () => {
      setAllReflections(dataService.getReflections());
    };
    loadData();

    // Long-polling simulation + event listener
    const interval = setInterval(loadData, 3000); 
    window.addEventListener('reflections_updated', loadData);
    window.addEventListener('storage', loadData); // Triggers across windows/tabs

    return () => {
      clearInterval(interval);
      window.removeEventListener('reflections_updated', loadData);
      window.removeEventListener('storage', loadData);
    };
  }, []);

  const studentReflections = useMemo(() => 
    allReflections.filter(r => r.studentId === selectedStudentId).sort((a, b) => b.submissionTimestamp - a.submissionTimestamp),
  [allReflections, selectedStudentId]);

  const filteredStudents = useMemo(() => {
    const students = yearFilter === 'ALL' ? MOCK_STUDENTS : MOCK_STUDENTS.filter(s => s.yearGroup === yearFilter);
    return students.map(s => ({
      ...s,
      isLive: allReflections.some(r => r.studentId === s.id && r.classCode === liveClassCode)
    }));
  }, [yearFilter, allReflections, liveClassCode]);

  const handleToggleIntervention = async (reflection: Reflection) => {
    setIsUpdating(true);
    await dataService.updateReflection({ ...reflection, interventionFlag: !reflection.interventionFlag });
    setIsUpdating(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
              SEL Command Center
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                Instant Sync
              </span>
            </h1>
            <div className="flex items-center gap-4">
              <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10">
                <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-1">Live Class Code</p>
                <p className="text-xl font-black tracking-widest font-mono text-white">{liveClassCode}</p>
              </div>
              <div className="h-10 w-px bg-white/10"></div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connected Students</p>
                <p className="text-lg font-bold">{filteredStudents.filter(s => s.isLive).length} Active</p>
              </div>
            </div>
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-xl">
            {['ALL', 'YR7', 'YR8', 'YR9', 'YR10'].map(year => (
              <button key={year} onClick={() => setYearFilter(year)} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${yearFilter === year ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}>{year}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-280px)]">
        <div className="lg:col-span-3 border-r border-slate-200 bg-white overflow-y-auto">
          <div className="divide-y divide-slate-100">
            {filteredStudents.map(student => {
              const count = allReflections.filter(r => r.studentId === student.id).length;
              return (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudentId(student.id)}
                  className={`w-full p-4 flex items-center justify-between hover:bg-slate-50 transition-colors text-left ${selectedStudentId === student.id ? 'bg-indigo-50/50 border-l-4 border-indigo-600' : 'border-l-4 border-transparent'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-slate-500 font-bold border border-slate-200 ${student.isLive ? 'ring-2 ring-emerald-500 ring-offset-2' : ''}`}>
                      {student.name[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{student.name}</p>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase">{student.yearGroup}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500">{count} REC</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-9 p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-280px)]">
          {studentReflections.map(r => (
            <div key={r.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{r.topicTitle}</h4>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Session: {r.classCode} • Submitted {new Date(r.submissionTimestamp).toLocaleTimeString()}</p>
                </div>
                <button onClick={() => handleToggleIntervention(r)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all ${r.interventionFlag ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-white text-slate-400 border-slate-200'}`}>
                  {r.interventionFlag ? 'FLAGGED' : 'FLAG ACTION'}
                </button>
              </div>
              <p className="text-slate-600 text-sm italic bg-slate-50 p-4 rounded-xl">"{r.reflectionText}"</p>
              <div className="bg-amber-50 p-4 rounded-xl text-xs text-amber-800 italic font-medium">AI: "{r.aiFeedback}"</div>
            </div>
          ))}
          {studentReflections.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-slate-300">
              <p className="font-bold">Waiting for live sync submissions...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
