
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export type SymptomType = 'diarrhea' | 'stomach_pain' | 'bloating' | 'nausea' | 'indigestion' | 'constipation' | 'other';
export type SymptomSeverity = 'mild' | 'moderate' | 'severe';

export type AnalysisScore = 'good' | 'warning' | 'bad';

export interface AnalysisResult {
  score: AnalysisScore;
  fatEstimate: number;
  advice: string;
  alternative: string;
}

export interface Meal {
  id: string;
  timestamp: string;
  type: MealType;
  content: string;
  analysis: AnalysisResult | null;
}

export interface Symptom {
  id: string;
  mealId: string;
  timestamp: string;
  type: SymptomType;
  severity: SymptomSeverity;
  notes: string;
}
