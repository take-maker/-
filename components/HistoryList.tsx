import React, { useState } from 'react';
import { Meal, Symptom, AnalysisScore } from '../types';
import SymptomLogger from './SymptomLogger';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { FaceSmileIcon } from './icons/FaceSmileIcon';

interface HistoryListProps {
  meals: Meal[];
  symptoms: Symptom[];
  onAddSymptom: (symptom: Omit<Symptom, 'id' | 'timestamp'>) => void;
}

// 食事タイプを日本語に変換するためのマッピング
const mealTypeLabels: { [key in Meal['type']]: string } = {
  breakfast: '朝食',
  lunch: '昼食',
  dinner: '夕食',
  snack: '間食'
};

// スコアに応じたアイコン
const scoreIcons: { [key in AnalysisScore]: React.ReactNode } = {
  good: <CheckCircleIcon className="h-6 w-6 text-emerald-500" />,
  warning: <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500" />,
  bad: <XCircleIcon className="h-6 w-6 text-red-500" />
};

const HistoryList: React.FC<HistoryListProps> = ({ meals, symptoms, onAddSymptom }) => {
  const [activeLoggerMealId, setActiveLoggerMealId] = useState<string | null>(null);

  const getSymptomsForMeal = (mealId: string) => {
    return symptoms.filter(s => s.mealId === mealId);
  }

  return (
    <div className="space-y-4">
      {meals.map((meal) => {
        const mealSymptoms = getSymptomsForMeal(meal.id);
        return (
          <div key={meal.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
            <div className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-lg text-emerald-700 dark:text-emerald-400">{mealTypeLabels[meal.type]}</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {new Date(meal.timestamp).toLocaleString('ja-JP', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-800 dark:text-slate-200 mt-1">{meal.content}</p>
                </div>
                <div className="flex-shrink-0 ml-2">
                  {meal.analysis ? scoreIcons[meal.analysis.score] : <div className="h-6 w-6"></div>}
                </div>
              </div>
              
              {meal.analysis && (
                 <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-md mt-3 text-sm text-slate-700 dark:text-slate-300">
                    <p><strong>評価:</strong> <span className="font-semibold">{meal.analysis.score === 'good' ? '良好' : meal.analysis.score === 'warning' ? '注意' : '要改善'}</span></p>
                    <p><strong>推定脂質量:</strong> {meal.analysis.fatEstimate}g</p>
                    <p><strong>アドバイス:</strong> {meal.analysis.advice}</p>
                 </div>
              )}

              {mealSymptoms.length > 0 && (
                <div className="mt-3 border-t dark:border-slate-600 pt-3">
                  <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">記録された症状:</h4>
                  <ul className="text-xs space-y-1">
                    {mealSymptoms.map(s => <li key={s.id} className="text-red-600 dark:text-red-400">{s.type} ({s.severity})</li>)}
                  </ul>
                </div>
              )}

              <div className="mt-4 text-right">
                <button
                  onClick={() => setActiveLoggerMealId(activeLoggerMealId === meal.id ? null : meal.id)}
                  className="bg-sky-100 text-sky-700 hover:bg-sky-200 dark:bg-sky-900 dark:text-sky-300 dark:hover:bg-sky-800 text-sm font-semibold py-1 px-3 rounded-full flex items-center gap-1.5 ml-auto transition-colors"
                >
                  <FaceSmileIcon className="h-4 w-4" />
                  {activeLoggerMealId === meal.id ? '閉じる' : '症状を記録'}
                </button>
              </div>

              {activeLoggerMealId === meal.id && (
                <div className="mt-4 border-t dark:border-slate-700 pt-4">
                  <SymptomLogger
                    mealId={meal.id}
                    onSubmit={(symptomData) => {
                      onAddSymptom(symptomData);
                      setActiveLoggerMealId(null);
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HistoryList;
