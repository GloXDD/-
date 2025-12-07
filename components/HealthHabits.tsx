import React from 'react';
import { HEALTH_TIPS } from '../constants';
import { AlertCircle, Moon, Activity, Sun, Droplets } from 'lucide-react';

// Icon mapping helper
const getIcon = (name: string) => {
  switch (name) {
    case 'salt-off': return <AlertCircle className="text-rose-500" />;
    case 'bed': return <Moon className="text-indigo-500" />;
    case 'activity': return <Activity className="text-teal-500" />;
    case 'sun': return <Sun className="text-amber-500" />;
    default: return <Droplets className="text-blue-500" />;
  }
};

export const HealthHabits: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      {HEALTH_TIPS.map((tip, index) => (
        <div 
          key={index} 
          className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-start gap-2 hover:shadow-md transition-shadow"
        >
          <div className="bg-slate-50 p-2 rounded-lg">
            {getIcon(tip.iconName)}
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-1">{tip.title}</h3>
            <p className="text-slate-500 text-xs leading-relaxed">{tip.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
