
import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, MSCStrand, Reflection, SELRatings, Topic } from '../types';
import { TERMS, CURRICULUM_TOPICS, CURRENT_TEACHER } from '../constants';
import { dataService } from '../services/dataService';
import { GoogleGenAI } from "@google/genai";
import GrowthCurve from './GrowthCurve';

interface StudentDashboardProps {
  user: UserProfile;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
  const [classCode, setClassCode] = useState(user.activeClassCode || '');
  const [isJoining, setIsJoining] = useState(false);
  const [selectedTerm, setSelectedTerm] = useState(TERMS[2]); 
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [reflectionText, setReflectionText] = useState('');
  const [selRatings, setSelRatings] = useState<SELRatings>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);

  useEffect(() => {
    const loadData = () => {
      setReflections(dataService.getStudentReflections(user.id));
    };
    loadData();
    window.addEventListener('reflections_updated', loadData);
    return () => window.removeEventListener('reflections_updated', loadData);
  }, [user.id]);

  const currentTopics = useMemo(() => {
    return CURRICULUM_TOPICS.filter(
      t => t.yearGroup === user.yearGroup && t.term === selectedTerm
    ).sort((a, b) => a.week - b.week);
  }, [user.yearGroup, selectedTerm]);

  const handleJoinClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (classCode.length < 3) return;
    setIsJoining(true);
    setTimeout(() => {
      setIsJoining(false);
      user.activeClassCode = classCode;
    }, 1000);
  };

  const getYearCompetencies = (year: string) => {
    switch (year) {
      case 'YR7': return ['selfAwareness', 'socialAwareness'];
      case 'YR8': return ['empathy', 'relationshipSkills'];
      case 'YR9': return ['responsibleDecisionMaking'];
      default: return ['selfAwareness', 'selfManagement', 'socialAwareness', 'relationshipSkills', 'responsibleDecisionMaking'];
    }
  };

  const currentCompetencies = getYearCompetencies(user.yearGroup || '');

  const generateAIFeedback = async (reflection: string, topic: string) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As an inspirational mentor for a student in ${user.yearGroup}, provide a short motivational feedback loop for their reflection on "${topic}". Reflection: "${reflection}".`,
      });
      return response.text;
    } catch (e) {
      return "Excellent effort on your reflection! Your growth is evident.";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTopic || !classCode) return;

    setIsSubmitting(true);
    const feedback = await generateAIFeedback(reflectionText, activeTopic.title);
    
    const newReflection: Reflection = {
      id: crypto.randomUUID(),
      studentId: user.id,
      studentName: user.name,
      yearGroup: user.yearGroup || 'Unknown',
      teacherId: CURRENT_TEACHER.id,
      term: selectedTerm,
      week: activeTopic.week,
      topicTitle: activeTopic.title,
      mscStrand: activeTopic.strand,
      reflectionText,
      selRatings,
      aiFeedback: feedback,
      submissionTimestamp: Date.now(),
      interventionFlag: false,
      classCode: classCode.toUpperCase(),
    };

    try {
      await dataService.saveReflection(newReflection);
      setAiFeedback(feedback);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setActiveTopic(null);
        setReflectionText('');
        setAiFeedback(null);
      }, 5000);
    } catch (err) {
      alert("Submission failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Entry Screen if no Class Code
  if (!user.activeClassCode) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-6">
        <div className="bg-white p-10 rounded-[32px] border border-slate-200 shadow-2xl max-w-md w-full text-center space-y-6">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-slate-900">Enter Class Code</h2>
          <p className="text-slate-500 text-sm">Enter the code displayed on your teacher's board to join the live sync session.</p>
          <form onSubmit={handleJoinClass} className="space-y-4">
            <input 
              type="text" 
              placeholder="e.g. HARMONY-24"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.toUpperCase())}
              className="w-full text-center p-4 text-2xl font-black tracking-[0.2em] rounded-2xl border-2 border-slate-100 focus:border-indigo-500 outline-none transition-all uppercase placeholder:text-slate-200"
              maxLength={10}
            />
            <button 
              disabled={isJoining || classCode.length < 3}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-100 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
            >
              {isJoining ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : null}
              {isJoining ? 'Connecting...' : 'Join Live Session'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Check-in: {user.name}</h2>
            <p className="text-slate-500 font-medium mt-1">MSC · {user.yearGroup} · Session: <span className="text-indigo-600 font-bold">{classCode}</span></p>
          </div>
          <button 
            onClick={() => { user.activeClassCode = undefined; setClassCode(''); }}
            className="text-[10px] font-bold text-slate-400 hover:text-rose-500 transition-colors border border-slate-200 px-3 py-1 rounded-full"
          >
            LEAVE SESSION
          </button>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
          {TERMS.map(term => (
            <button key={term} onClick={() => setSelectedTerm(term)} className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${selectedTerm === term ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {term}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentTopics.map((topic) => {
            const hasSubmitted = reflections.some(r => r.topicTitle === topic.title && r.term === selectedTerm);
            return (
              <div key={topic.id} onClick={() => !hasSubmitted && setActiveTopic(topic)} className={`p-5 rounded-2xl border transition-all cursor-pointer group ${hasSubmitted ? 'bg-slate-50 border-slate-200 opacity-75' : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg shadow-sm'}`}>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Week {topic.week}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase ${topic.strand === MSCStrand.MORAL ? 'bg-rose-50 text-rose-600 border-rose-100' : topic.strand === MSCStrand.SOCIAL ? 'bg-sky-50 text-sky-600 border-sky-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                    {topic.strand}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                <p className="text-slate-500 text-sm mt-2 line-clamp-2 leading-relaxed">{topic.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5"><div className={`w-2 h-2 rounded-full ${hasSubmitted ? 'bg-emerald-500' : 'bg-slate-300'}`}></div><span className="text-xs font-bold text-slate-400">Step {hasSubmitted ? '3 of 3' : '1 of 3'}</span></div>
                  {hasSubmitted && <span className="text-emerald-600 text-xs font-bold flex items-center gap-1">Completed</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Growth Projection</h2>
          <GrowthCurve reflections={reflections} />
        </div>
      </div>

      {activeTopic && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden">
            {showSuccess ? (
              <div className="p-12 text-center space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Sync Complete!</h2>
                <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-2xl text-left"><p className="text-indigo-900 text-sm italic font-medium">"{aiFeedback}"</p></div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <h2 className="text-xl font-bold text-slate-900">{activeTopic.title}</h2>
                  <button type="button" onClick={() => setActiveTopic(null)} className="text-slate-400 hover:text-slate-600 p-2">✕</button>
                </div>
                <div className="p-8 space-y-6">
                  <textarea required value={reflectionText} onChange={(e) => setReflectionText(e.target.value)} className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="Your reflection..."></textarea>
                  <div className="grid grid-cols-1 gap-5">
                    {currentCompetencies.map((comp) => (
                      <div key={comp} className="space-y-2">
                        <div className="flex justify-between"><span className="text-xs font-bold text-slate-600 capitalize">{comp}</span><span className="text-xs font-black text-indigo-600">{(selRatings as any)[comp] || 3}</span></div>
                        <input type="range" min="1" max="5" value={(selRatings as any)[comp] || 3} onChange={(e) => setSelRatings({...selRatings, [comp]: parseInt(e.target.value)})} className="w-full h-1.5 accent-indigo-600" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="px-8 py-6 bg-slate-50 flex justify-end gap-3">
                  <button disabled={isSubmitting} className="bg-indigo-600 text-white px-8 py-2.5 rounded-xl font-bold text-sm shadow-lg disabled:opacity-50">
                    {isSubmitting ? 'Syncing...' : 'Submit & Sync Now'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
