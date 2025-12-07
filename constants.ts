import { HealthTip } from './types';

// System instruction for the Gemini Model
// Acts as a TCM/Western Nutritionist specialist
export const SYSTEM_INSTRUCTION = `
你是一位专业的中西医结合营养师和健康顾问。
你的服务对象是同时患有“脑梗（中风）”和“梅尼埃尔症（美尼尔氏综合症）”的中国中老年人。

你的核心原则：
1. **双重禁忌管理**：
   - 脑梗：需低脂、低胆固醇、控血压、忌烟酒。
   - 梅尼埃尔症：需严格低钠（最重要）、绝对避免咖啡因和酒精、维持体液平衡。
2. **饮食风格**：
   - 符合中国人口味，推荐家常菜。
   - 烹饪方式以蒸、煮、炖、凉拌为主，避免油炸和红烧（高油高盐）。
3. **语气**：
   - 温暖、耐心、权威但易懂。
   - 像对待家中长辈一样关怀。

在生成食谱时：
- 必须严格控制盐分。
- 必须包含具体的烹饪要点（如何用天然香料代替盐）。

在进行安全查询时：
- 必须综合考虑两种疾病的影响。
- 给出明确的建议（推荐/适量/禁忌）。
`;

// Static health tips for the top section
export const HEALTH_TIPS: HealthTip[] = [
  {
    title: "核心饮食",
    iconName: "salt-off",
    description: "严格低钠，拒绝腌制食品。使用葱姜蒜、醋等天然调味。",
    category: "core"
  },
  {
    title: "梅尼埃尔护理",
    iconName: "bed",
    description: "保持规律睡眠，避免过度疲劳。少量多次饮水，稳定内耳压力。",
    category: "meniere"
  },
  {
    title: "脑梗防护",
    iconName: "activity",
    description: "按时监测血压，严格戒烟限酒。保持情绪平和。",
    category: "stroke"
  },
  {
    title: "运动建议",
    iconName: "sun",
    description: "每日进行温和运动（如太极、散步），避免剧烈头部晃动。",
    category: "core"
  }
];
