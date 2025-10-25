
import React, { useState, useCallback } from 'react';
import { Meal, Symptom, AnalysisResult } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { analyzeMealWithGemini } from './services/geminiService';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MealInputModal from './components/MealInputModal';
import AnalysisModal from './components/AnalysisModal';
import { PlusCircleIcon } from './components/icons/PlusCircleIcon';

const App: React.FC = () => {
  const [meals, setMeals] = useLocalStorage<Meal[]>('bilebalance-meals', []);
  const [symptoms, setSymptoms] = useLocalStorage<Symptom[]>('bilebalance-symptoms', []);
  
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddMeal = async (mealData: Omit<Meal, 'id' | 'timestamp' | 'analysis'>) => {
    setIsMealModalOpen(false);
    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeMealWithGemini(mealData.content);
      const newMeal: Meal = {
        ...mealData,
        id: new Date().toISOString(),
        timestamp: new Date().toISOString(),
        analysis,
      };
      setMeals(prevMeals => [newMeal, ...prevMeals]);
      setCurrentAnalysis(analysis);
      setIsAnalysisModalOpen(true);
    } catch (err) {
      console.error(err);
      setError('食事の分析に失敗しました。時間をおいて再度お試しください。');
      // Even if analysis fails, save the meal
      const newMeal: Meal = {
        ...mealData,
        id: new Date().toISOString(),
        timestamp: new Date().toISOString(),
        analysis: null,
      };
      setMeals(prevMeals => [newMeal, ...prevMeals]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddSymptom = useCallback((symptom: Omit<Symptom, 'id' | 'timestamp'>) => {
    const newSymptom: Symptom = {
      ...symptom,
      id: new Date().toISOString(),
      timestamp: new Date().toISOString(),
    };
    setSymptoms(prevSymptoms => [...prevSymptoms, newSymptom]);
  }, [setSymptoms]);

  return (
    <div className="min-h-screen bg-emerald-50">
      <Header />
      <main className="container mx-auto p-4 pb-24">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">エラー: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <Dashboard 
          meals={meals} 
          symptoms={symptoms}
          onAddSymptom={handleAddSymptom} 
        />
      </main>
      
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-slate-700">食事内容を分析中...</p>
            <p className="text-sm text-slate-500">AIがアドバイスを生成しています</p>
          </div>
        </div>
      )}

      {isMealModalOpen && (
        <MealInputModal 
          onClose={() => setIsMealModalOpen(false)}
          onSubmit={handleAddMeal}
        />
      )}

      {isAnalysisModalOpen && currentAnalysis && (
        <AnalysisModal
          analysis={currentAnalysis}
          onClose={() => setIsAnalysisModalOpen(false)}
        />
      )}

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-slate-200 p-4 flex justify-center">
        <button
          onClick={() => setIsMealModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 flex items-center gap-2 text-lg"
        >
          <PlusCircleIcon className="h-6 w-6" />
          食事を記録する
        </button>
      </div>
    </div>
  );
};

export default App;
