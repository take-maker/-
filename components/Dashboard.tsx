
import React from 'react';
import { Meal, Symptom } from '../types';
import HistoryList from './HistoryList';
import WelcomeMessage from './WelcomeMessage';

interface DashboardProps {
  meals: Meal[];
  symptoms: Symptom[];
  onAddSymptom: (symptom: Omit<Symptom, 'id' | 'timestamp'>) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ meals, symptoms, onAddSymptom }) => {
  return (
    <div>
      {meals.length === 0 ? (
        <WelcomeMessage />
      ) : (
        <HistoryList meals={meals} symptoms={symptoms} onAddSymptom={onAddSymptom} />
      )}
    </div>
  );
};

export default Dashboard;
