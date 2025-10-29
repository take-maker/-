import React from 'react';
import { Meal, Symptom } from '../types';
import HistoryList from './HistoryList';
import WelcomeMessage from './WelcomeMessage';

interface HistoryScreenProps {
  meals: Meal[];
  symptoms: Symptom[];
  onAddSymptom: (symptom: Omit<Symptom, 'id' | 'timestamp'>) => void;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ meals, symptoms, onAddSymptom }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 border-b-2 border-emerald-200 dark:border-emerald-700 pb-2 mb-4">
        食事と症状の履歴
      </h2>
      {meals.length === 0 ? (
        <WelcomeMessage isHistoryEmpty={true} />
      ) : (
        <HistoryList meals={meals} symptoms={symptoms} onAddSymptom={onAddSymptom} />
      )}
    </div>
  );
};

// HistoryScreen.tsxとしてリネームすることを推奨
export default HistoryScreen;
