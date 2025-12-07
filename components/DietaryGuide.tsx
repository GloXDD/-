import React, { useState } from 'react';
import { CheckCircle2, XCircle, Brain, Ear, Utensils, ShoppingBag, ChefHat, Info, ChevronDown, ChevronUp } from 'lucide-react';

const MacroCard: React.FC<{ 
  title: string; 
  good: string[]; 
  bad: string[]; 
  focus?: string 
}> = ({ title, good, bad, focus }) => (
  <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col h-full">
    <h3 className="font-bold text-slate-800 mb-3 text-lg border-b border-slate-100 pb-2">{title}</h3>
    
    <div className="mb-3">
      <div className="flex items-center gap-1.5 text-teal-600 font-medium text-sm mb-1.5">
        <CheckCircle2 size={16} /> 选择
      </div>
      <ul className="text-xs text-slate-600 space-y-1 pl-1">
        {good.map((item, i) => <li key={i}>• {item}</li>)}
      </ul>
    </div>

    <div>
      <div className="flex items-center gap-1.5 text-rose-500 font-medium text-sm mb-1.5">
        <XCircle size={16} /> 限制
      </div>
      <ul className="text-xs text-slate-600 space-y-1 pl-1">
        {bad.map((item, i) => <li key={i}>• {item}</li>)}
      </ul>
    </div>

    {focus && (
      <div className="mt-auto pt-3 text-[10px] text-slate-400 font-medium bg-slate-50 p-2 rounded-lg mt-2">
        {focus}
      </div>
    )}
  </div>
);

const SectionToggle: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="text-teal-600">{icon}</div>
          <h3 className="font-bold text-slate-800 text-base">{title}</h3>
        </div>
        {isOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
      </button>
      {isOpen && <div className="p-4 animate-fade-in">{children}</div>}
    </div>
  );
};

export const DietaryGuide: React.FC = () => {
  return (
    <div className="px-4 space-y-4">
      
      {/* 1. Macronutrients */}
      <SectionToggle title="精细化饮食管理 (宏量营养素)" icon={<Info />} defaultOpen={true}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <MacroCard 
            title="脂肪 (油)"
            good={["单不饱和脂肪 (橄榄油、茶油)", "Omega-3 (深海鱼)"]}
            bad={["饱和脂肪 (猪油、牛油)", "反式脂肪 (人造奶油)"]}
            focus="【脑梗重点】低脂低胆固醇"
          />
          <MacroCard 
            title="碳水 (主食)"
            good={["低GI (全谷物、糙米)", "燕麦、杂豆"]}
            bad={["精加工碳水 (白面包)", "甜点、高糖饮料"]}
            focus="【双重益处】稳血糖防眩晕"
          />
          <MacroCard 
            title="蛋白质"
            good={["鱼肉、鸡胸肉", "豆腐、豆制品"]}
            bad={["动物内脏、肥肉", "加工肉 (香肠、火腿)"]}
            focus="【脑梗重点】优质蛋白护血管"
          />
        </div>
      </SectionToggle>

      {/* 2. Disease Specifics */}
      <SectionToggle title="双重疾病护理重点" icon={<Brain />}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
            <h4 className="flex items-center gap-2 font-bold text-blue-800 mb-3">
              <Brain size={18} /> 脑梗 (中风) 关注
            </h4>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">推荐</span>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  <strong>富含钾:</strong> 香蕉、菠菜、土豆。<br/>
                  <strong>抗氧化:</strong> 蓝莓、深色蔬菜。<br/>
                  <strong>高纤维:</strong> 燕麦、糙米。<br/>
                  <strong>软食:</strong> 若有吞咽困难，需打成泥。
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded">限制</span>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  高盐高糖、浓肉汤、动物皮。
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
            <h4 className="flex items-center gap-2 font-bold text-purple-800 mb-3">
              <Ear size={18} /> 梅尼埃尔症关注
            </h4>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold text-purple-600 bg-purple-100 px-2 py-0.5 rounded">强调</span>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  <strong>新鲜食材:</strong> 未加工的蔬果肉类。<br/>
                  <strong>少量多餐:</strong> 每日5-6餐，每3-4h进食。<br/>
                  <strong>均匀补水:</strong> 全天候小口喝水。
                </p>
              </div>
              <div>
                <span className="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded">绝对禁止</span>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  咖啡、浓茶、酒精、尼古丁。<br/>
                  鸡精、味精、甜食、果汁。
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionToggle>

      {/* 3. Dining Guide */}
      <SectionToggle title="中国胃: 低钠与外卖指南" icon={<Utensils />}>
        <div className="space-y-4">
          {/* Home Cooking */}
          <div className="bg-orange-50/50 p-3 rounded-lg border border-orange-100">
            <h4 className="flex items-center gap-2 font-bold text-orange-800 mb-2 text-sm">
              <ChefHat size={16} /> 家庭低钠烹饪 (用“香”代“咸”)
            </h4>
            <ul className="text-xs text-slate-700 space-y-2">
              <li className="flex gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>香料爆锅:</strong> 多用葱姜蒜、花椒爆香。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>天然提鲜:</strong> 加入切碎的香菇/蘑菇，鲜味胜鸡精。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-orange-500 font-bold">•</span>
                <span><strong>酸甜平衡:</strong> 用醋或柠檬汁凸显食材甜味，少用盐。</span>
              </li>
            </ul>
          </div>

          {/* Takeout */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
             <h4 className="flex items-center gap-2 font-bold text-slate-800 mb-2 text-sm">
              <ShoppingBag size={16} /> 外卖点餐策略 (点单必留言)
            </h4>
             <div className="grid grid-cols-2 gap-3">
                <div>
                   <div className="text-teal-600 font-bold text-xs mb-1">✅ 优先选择</div>
                   <p className="text-[10px] text-slate-600">留言: "少盐、不放味精"</p>
                   <ul className="text-[10px] text-slate-500 list-disc pl-3 mt-1 space-y-0.5">
                     <li>蒸点/白切 (白切鸡, 蒸鱼)</li>
                     <li>素炒/清汤 (要求蔬菜"过水")</li>
                     <li>白米饭, 杂粮粥</li>
                   </ul>
                </div>
                <div>
                   <div className="text-rose-600 font-bold text-xs mb-1">⚠️ 坚决避开</div>
                   <p className="text-[10px] text-slate-600">高钠高风险区</p>
                   <ul className="text-[10px] text-slate-500 list-disc pl-3 mt-1 space-y-0.5">
                     <li>腌制/卤味 (腊肉, 酱鸭)</li>
                     <li>浓酱菜 (红烧, 鱼香, 宫保)</li>
                     <li>速食汤 (紫菜蛋花汤)</li>
                   </ul>
                </div>
             </div>
          </div>
        </div>
      </SectionToggle>
    </div>
  );
};