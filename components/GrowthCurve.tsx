
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Reflection } from '../types';

interface GrowthCurveProps {
  reflections: Reflection[];
}

const GrowthCurve: React.FC<GrowthCurveProps> = ({ reflections }) => {
  if (reflections.length === 0) {
    return (
      <div className="h-48 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex items-center justify-center flex-col gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        <p className="text-slate-400 text-sm font-medium">Insufficient data for growth projection</p>
      </div>
    );
  }

  // Cast Object.values result to number[] to fix arithmetic type errors in reduction
  const chartData = reflections.map(r => ({
    week: `W${r.week}`,
    total: ((Object.values(r.selRatings) as number[]).reduce((a, b) => a + b, 0) / 5).toFixed(1)
  })).sort((a, b) => a.week.localeCompare(b.week));

  return (
    <div className="h-64 w-full bg-white p-4 rounded-xl border border-slate-200">
      <h3 className="text-sm font-bold text-slate-700 mb-4 uppercase tracking-wider">SEL Mastery Trend</h3>
      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 5]} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Line 
            type="monotone" 
            dataKey="total" 
            stroke="#4f46e5" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#4f46e5' }}
            activeDot={{ r: 6, strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GrowthCurve;
