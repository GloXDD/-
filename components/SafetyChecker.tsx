import React, { useState } from 'react';
import { checkSafety } from '../services/geminiService';
import { SafetyResult } from '../types';
import { Search, ShieldCheck, ShieldAlert, ShieldX, HelpCircle, Loader2 } from 'lucide-react';

export const SafetyChecker: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<SafetyResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const safetyData = await checkSafety(query);
      setResult(safetyData);
      
      // TODO: Log search query to domestic Cloud Database for history tracking
      // e.g., await db.collection('search_logs').add({ query, result: safetyData });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getSafetyConfig = (level: string) => {
    switch (level) {
      case 'SAFE':
        return { icon: <ShieldCheck size={32} />, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' };
      case 'CAUTION':
        return { icon: <ShieldAlert size={32} />, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
      case 'AVOID':
        return { icon: <ShieldX size={32} />, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' };
      default:
        return { icon: <HelpCircle size={32} />, color: 'text-slate-600', bg: 'bg-slate-50', border: 'border-slate-200' };
    }
  };

  return (
    <div className="px-4 pb-8">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入食物或药物（如：三七粉、咖啡）"
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-slate-700"
          />
          <Search className="absolute left-3.5 top-3.5 text-slate-400" size={20} />
          <button 
            type="submit" 
            disabled={loading || !query.trim()}
            className="absolute right-2 top-2 bg-teal-600 text-white p-1.5 rounded-lg disabled:opacity-50"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : "查询"}
          </button>
        </form>

        {result && (
          <div className={`mt-6 p-4 rounded-xl border ${getSafetyConfig(result.safetyLevel).bg} ${getSafetyConfig(result.safetyLevel).border} animate-fade-in`}>
            <div className="flex items-start gap-4">
              <div className={`${getSafetyConfig(result.safetyLevel).color} mt-1`}>
                {getSafetyConfig(result.safetyLevel).icon}
              </div>
              <div>
                <h3 className={`text-lg font-bold ${getSafetyConfig(result.safetyLevel).color}`}>
                  {result.summary}
                </h3>
                <p className="text-slate-700 text-sm mt-2 leading-relaxed">
                  {result.detailedExplanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
