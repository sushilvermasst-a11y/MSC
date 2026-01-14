
import React, { useState } from 'react';
import { UserRole, UserProfile } from './types';
import { MOCK_STUDENTS, CURRENT_TEACHER } from './constants';
import Header from './components/Header';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';

/**
 * SEL Harmony – Classroom Success Portal
 * Architecture Fix: Implements a shared Persistence Layer (dataService) 
 * so reflections persist across sessions and roles.
 */
const App: React.FC = () => {
  // Demo simulation state for role switching
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_STUDENTS[0]);

  const handleToggleRole = () => {
    if (currentUser.role === UserRole.STUDENT) {
      setCurrentUser(CURRENT_TEACHER);
    } else {
      setCurrentUser(MOCK_STUDENTS[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 antialiased">
      <Header user={currentUser} onLogout={handleToggleRole} />
      
      <main className="flex-1">
        {currentUser.role === UserRole.STUDENT ? (
          <StudentDashboard user={currentUser} />
        ) : (
          <TeacherDashboard user={currentUser} />
        )}
      </main>

      {/* Persistence Note Overlay (Development only) */}
      <div className="fixed bottom-4 right-4 z-[9999]">
        <div className="bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-2 border border-white/20">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
          Shared Datastore Active (localStorage Persistence)
        </div>
      </div>
    </div>
  );
};

export default App;
