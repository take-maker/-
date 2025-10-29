// 食事の種類
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

// 症状の種類と重症度
export type SymptomType = 'diarrhea' | 'stomach_pain' | 'bloating' | 'nausea' | 'indigestion' | 'constipation' | 'other';
export type SymptomSeverity = 'mild' | 'moderate' | 'severe';

// AIによる分析結果の評価スコア
export type AnalysisScore = 'good' | 'warning' | 'bad';

// AIによる分析結果のデータ構造
export interface AnalysisResult {
  score: AnalysisScore;
  fatEstimate: number;
  advice: string;
  alternative: string;
}

// 食事記録のデータ構造
export interface Meal {
  id: string;
  timestamp: string;
  type: MealType;
  content: string;
  analysis: AnalysisResult | null;
}

// 症状記録のデータ構造
export interface Symptom {
  id: string;
  mealId: string;
  timestamp: string;
  type: SymptomType;
  severity: SymptomSeverity;
  notes: string;
}

// 運動習慣のレベル
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';

// ユーザープロファイルのデータ構造
export interface UserProfile {
  // 1. 基本情報
  age: string;
  gender: 'male' | 'female' | 'other' | '';
  weight: string;
  
  // 2. 手術日
  surgeryDate: string; // YYYY-MM-DD
  
  // 3. 主な症状
  mainSymptoms: string;
  
  // 4. アレルギー
  allergies: string;
  
  // 5. 運動習慣
  activityLevel: ActivityLevel | '';
  
  // 6. その他の健康情報
  otherConditions: string;
  
  // 7. アプリで達成したいこと
  goals: string;

  // メタデータ
  lastUpdate: string; // ISO 8601形式のタイムスタンプ
}

// プロファイル更新モーダル用のデータ構造
export interface ProfileUpdateData {
  symptomChange: string;
  weightChange: string;
  lifeChange: string;
  medicalUpdate: string;
}
