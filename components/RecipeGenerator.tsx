import React, { useState } from 'react';
import { generateDailyMealPlan } from '../services/geminiService';
import { MealPlan, Dish, BreakfastMeal, LunchDinnerMeal } from '../types';
import { Utensils, RefreshCw, ChefHat, Coffee, Sun, Moon } from 'lucide-react';

const DishCard: React.FC<{ dish: Dish; type: 'main' | 'veg' | 'side' }> = ({ dish, type }) => {
  if (!dish) return null;
  
  const getColors = () => {
    switch(type) {
      case 'main': return { bg: 'bg-orange-50', border: 'border-orange-200', tagBg: 'bg-orange-100', tagText: 'text-orange-600', label: '主菜' };
      case 'veg': return { bg: 'bg-green-50', border: 'border-green-200', tagBg: 'bg-green-100', tagText: 'text-green-600', label: '素菜' };
      case 'side': return { bg: 'bg-yellow-50', border: 'border-yellow-200', tagBg: 'bg-yellow-100', tagText: 'text-yellow-600', label: '搭配' };
    }
  };

  const colors = getColors();
  
  return (
    <div className={`mt-2 p-3 rounded-lg ${colors.bg} border border-opacity-50 ${colors.border}`}>
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-slate-800">{dish.name || '未命名菜品'}</h4>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${colors.tagBg} ${colors.tagText}`}>
          {colors.label}
        </span>
      </div>
      <p className="text-xs text-slate-500 mt-1">
        食材: {dish.ingredients?.join('、') || '暂无'}
      </p>
      <div className="mt-2 flex items-start gap-1.5">
        <ChefHat size={14} className="text-slate-400 mt-0.5 shrink-0" />
        <p className="text-xs text-slate-600 italic">"{dish.cookingTip || '清淡烹饪'}"</p>
      </div>
    </div>
  );
};

const MealSection: React.FC<{ 
  title: string; 
  subtitle: string; 
  icon: React.ReactNode; 
  headerColor: string; 
  options: any[]; // Can be BreakfastMeal[] or LunchDinnerMeal[]
  type: 'breakfast' | 'lunch' | 'dinner';
}> = ({ title, subtitle, icon, headerColor, options, type }) => {
  const [selectedOption, setSelectedOption] = useState(0);

  if (!options || options.length === 0) return (
    <div className="text-center text-slate-400 text-sm py-4">暂无{title}建议</div>
  );

  const currentOption = options[selectedOption];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
      {/* Header */}
      <div className={`${headerColor} p-3 border-b flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-slate-800 font-bold text-sm">{title}</span>
          <span className="text-xs text-slate-500 hidden sm:inline">| {subtitle}</span>
        </div>
      </div>

      {/* Option Tabs */}
      <div className="flex border-b border-slate-100">
        {options.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedOption(idx)}
            className={`flex-1 py-2 text-xs font-medium transition-colors ${
              selectedOption === idx 
                ? 'text-teal-600 bg-teal-50 border-b-2 border-teal-500' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            方案 {idx + 1}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 animate-fade-in">
        {type === 'breakfast' ? (
          <>
            <DishCard dish={(currentOption as BreakfastMeal).mainDish} type="main" />
            <DishCard dish={(currentOption as BreakfastMeal).sideDish} type="side" />
          </>
        ) : (
          <>
             <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                <span className="font-semibold text-teal-600">推荐主食:</span> 
                {(currentOption as LunchDinnerMeal).staple}
              </div>
            <DishCard dish={(currentOption as LunchDinnerMeal).mainDish} type="main" />
            <DishCard dish={(currentOption as LunchDinnerMeal).vegetableDish} type="veg" />
          </>
        )}
      </div>
    </div>
  );
};

export const RecipeGenerator: React.FC = () => {
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const plan = await generateDailyMealPlan();
      setMealPlan(plan);
      
      // TODO: In a real app, save 'plan' to a domestic Cloud DB here.
      // e.g., await db.collection('history').add({ date: new Date(), plan });

    } catch (err) {
      setError("网络繁忙，请稍后再试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-bold py-4 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mb-6"
      >
        {loading ? (
          <RefreshCw className="animate-spin" />
        ) : (
          <Utensils />
        )}
        <span className="text-lg">
          {loading ? "正在为您定制今日食谱..." : "一键生成今日低钠餐"}
        </span>
      </button>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl text-center text-sm mb-4">
          {error}
        </div>
      )}

      {mealPlan && !loading && (
        <div className="space-y-2 animate-fade-in">
          <MealSection 
            title="早餐" 
            subtitle="开启活力一天"
            type="breakfast"
            icon={<Coffee size={18} className="text-amber-600" />}
            headerColor="bg-amber-50 border-amber-100"
            options={mealPlan?.breakfast}
          />

          <MealSection 
            title="午餐" 
            subtitle="营养均衡"
            type="lunch"
            icon={<Sun size={18} className="text-orange-600" />}
            headerColor="bg-orange-50 border-orange-100"
            options={mealPlan?.lunch}
          />

          <MealSection 
            title="晚餐" 
            subtitle="清淡易消化"
            type="dinner"
            icon={<Moon size={18} className="text-indigo-600" />}
            headerColor="bg-indigo-50 border-indigo-100"
            options={mealPlan?.dinner}
          />
        </div>
      )}
    </div>
  );
};