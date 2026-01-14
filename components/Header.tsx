
import React from 'react';
import { UserProfile, UserRole } from '../types';

interface HeaderProps {
  user: UserProfile;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl italic shadow-md">
          H
        </div>
        <div>
          <h1 className="text-slate-900 font-bold text-lg leading-tight">SEL Harmony</h1>
          <p className="text-slate-500 text-xs font-medium tracking-wide">Classroom Success Portal</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-slate-900 font-semibold text-sm">{user.name}</p>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
            user.role === UserRole.TEACHER 
              ? 'bg-amber-100 text-amber-700 border border-amber-200' 
              : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
          }`}>
            {user.role}
          </span>
        </div>
        <button 
          onClick={onLogout}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          title="Switch Role"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
