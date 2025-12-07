import React from 'react';
import { HeartPulse, Info } from 'lucide-react';

export const Header: React.FC = () => (
  <header className="bg-gradient-to-r from-teal-600 to-teal-500 text-white p-6 shadow-lg rounded-b-3xl">
    <div className="flex items-center gap-3 mb-2">
      <div className="bg-white/20 p-2 rounded-full">
        <HeartPulse size={32} className="text-white" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight">双重健康管家</h1>
    </div>
    <p className="text-teal-50 text-sm font-medium opacity-90 pl-1">
      脑梗 & 梅尼埃尔症 · 专属护理助手
    </p>
  </header>
);

export const Footer: React.FC = () => (
  <footer className="mt-12 py-6 text-center text-slate-400 text-xs">
    <p className="flex items-center justify-center gap-1 mb-1">
      <Info size={14} />
      <span>免责声明：本应用建议仅供参考，不可替代专业医疗诊断。</span>
    </p>
    <p>数据来源：AI 智能综合分析库 (Powered by Gemini)</p>
  </footer>
);

export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-4 mt-8 px-2">
    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
      <span className="w-1.5 h-6 bg-teal-500 rounded-full inline-block"></span>
      {title}
    </h2>
    {subtitle && <p className="text-slate-500 text-sm mt-1 pl-4">{subtitle}</p>}
  </div>
);
