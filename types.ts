// Define the structure for a single dish in a meal
export interface Dish {
  name: string;
  ingredients: string[];
  cookingTip: string;
}

// Structure for Breakfast (usually simpler)
export interface BreakfastMeal {
  mainDish: Dish; // e.g., Porridge, Soy Milk
  sideDish: Dish; // e.g., Egg, Corn, Sweet Potato
}

// Structure for Lunch/Dinner (complex)
export interface LunchDinnerMeal {
  mainDish: Dish;
  vegetableDish: Dish;
  staple: string;
}

// Define the structure for a full day's meal plan with multiple options
export interface MealPlan {
  breakfast: BreakfastMeal[]; // Array of options
  lunch: LunchDinnerMeal[];   // Array of options
  dinner: LunchDinnerMeal[];  // Array of options
}

// Define the structure for safety search results
export interface SafetyResult {
  safetyLevel: 'SAFE' | 'CAUTION' | 'AVOID' | 'UNKNOWN';
  summary: string;
  detailedExplanation: string;
}

export interface HealthTip {
  title: string;
  iconName: string;
  description: string;
  category: 'core' | 'meniere' | 'stroke';
}