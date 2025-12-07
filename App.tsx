import React from 'react';
import { Header, Footer, SectionTitle } from './components/LayoutComponents';
import { HealthHabits } from './components/HealthHabits';
import { DietaryGuide } from './components/DietaryGuide';
import { RecipeGenerator } from './components/RecipeGenerator';
import { SafetyChecker } from './components/SafetyChecker';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 max-w-md mx-auto shadow-2xl overflow-hidden relative">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50">
        <Header />
      </div>

      <main className="pb-10">
        {/* Section 1: Health Habits */}
        <SectionTitle 
          title="每日健康提醒" 
          subtitle="脑梗 & 梅尼埃尔症联合护理要点" 
        />
        <HealthHabits />

        {/* Section 2: Dietary Guidelines (New) */}
        <SectionTitle 
          title="饮食与护理指南" 
          subtitle="营养素管理与外卖建议"
        />
        <DietaryGuide />

        {/* Section 3: Recipe Generator */}
        <SectionTitle 
          title="今天吃什么？" 
          subtitle="AI 定制低钠护血管中式餐单"
        />
        <RecipeGenerator />

        {/* Section 4: Safety Checker */}
        <SectionTitle 
          title="安全查询助手" 
          subtitle="查食物/药物是否相克或禁忌"
        />
        <SafetyChecker />
      </main>

      <Footer />
    </div>
  );
};

export default App;