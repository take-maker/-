import React, { useState, useCallback, useEffect } from 'react';
import { Meal, Symptom, AnalysisResult, UserProfile } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { analyzeMealWithGemini } from './services/geminiService';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import ProfileScreen from './components/ProfileScreen';
import HistoryScreen from './components/HistoryScreen';
import MealInputModal from './components/MealInputModal';
import AnalysisModal from './components/AnalysisModal';
import UpdateProfileModal from './components/UpdateProfileModal';
import Footer from './components/Footer';
import { PlusCircleIcon } from './components/icons/PlusCircleIcon';

// アプリケーションの表示画面を管理するための型定義
export type View = 'home' | 'profile' | 'history';

const App: React.FC = () => {
  // ローカルストレージからデータを読み込むためのカスタムフック
  const [profile, setProfile] = useLocalStorage<UserProfile | null>('gallbladder-care-profile', null);
  const [meals, setMeals] = useLocalStorage<Meal[]>('gallbladder-care-meals', []);
  const [symptoms, setSymptoms] = useLocalStorage<Symptom[]>('gallbladder-care-symptoms', []);
  
  // UIの状態を管理するstate
  const [currentView, setCurrentView] = useState<View>('home');
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);
  const [isUpdateProfileModalOpen, setIsUpdateProfileModalOpen] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // アプリ起動時にプロファイルの有無をチェック
  useEffect(() => {
    // プロファイルが存在しない場合、プロフィール設定画面を表示
    if (!profile) {
      setCurrentView('profile');
    } else {
      // プロファイルが存在し、最終更新から1週間以上経過している場合、更新モーダルを表示
      const lastUpdate = new Date(profile.lastUpdate);
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      if (lastUpdate < oneWeekAgo) {
        console.log("最終更新から1週間以上経過したため、更新モーダルを表示します。");
        setIsUpdateProfileModalOpen(true);
      }
    }
  }, []); // 空の依存配列で、初回レンダリング時のみ実行

  // 食事追加のハンドラ
  const handleAddMeal = async (mealData: Omit<Meal, 'id' | 'timestamp' | 'analysis'>) => {
    setIsMealModalOpen(false);
    setIsLoading(true);
    setError(null);
    try {
      // Gemini APIを呼び出して食事内容を分析
      const analysis = await analyzeMealWithGemini(mealData.content, profile);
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
      // 分析失敗時も食事記録は保存する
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

  // 症状追加のハンドラ
  const handleAddSymptom = useCallback((symptom: Omit<Symptom, 'id' | 'timestamp'>) => {
    const newSymptom: Symptom = {
      ...symptom,
      id: new Date().toISOString(),
      timestamp: new Date().toISOString(),
    };
    setSymptoms(prevSymptoms => [...prevSymptoms, newSymptom]);
  }, [setSymptoms]);

  // プロファイル保存のハンドラ
  const handleSaveProfile = (newProfile: UserProfile) => {
    console.log("プロファイル保存完了");
    setProfile(newProfile);
    setCurrentView('home');
  };

  // 表示する画面を切り替えるコンポーネント
  const renderContent = () => {
    // プロファイルが未設定の場合は、常にプロファイル画面を表示
    if (!profile) {
      return <ProfileScreen profile={profile} onSave={handleSaveProfile} />;
    }
    // currentViewの値に応じて表示する画面を切り替え
    switch (currentView) {
      case 'history':
        return <HistoryScreen meals={meals} symptoms={symptoms} onAddSymptom={handleAddSymptom} />;
      case 'profile':
        return <ProfileScreen profile={profile} onSave={handleSaveProfile} />;
      case 'home':
      default:
        return <HomeScreen setView={setCurrentView} onRecordMeal={() => setIsMealModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-slate-900 flex flex-col">
      <Header setView={setCurrentView} showHomeButton={!!profile && currentView !== 'home'} />
      <main className="container mx-auto p-4 pb-24 flex-grow">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">エラー: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        {renderContent()}
      </main>
      
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center dark:bg-slate-800">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-emerald-500 mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">食事内容を分析中...</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">AIがアドバイスを生成しています</p>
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
      
      {isUpdateProfileModalOpen && profile && (
        <UpdateProfileModal
          profile={profile}
          onClose={() => setIsUpdateProfileModalOpen(false)}
          onUpdate={(updatedProfile) => {
            setProfile(updatedProfile);
            setIsUpdateProfileModalOpen(false);
          }}
        />
      )}
      
      <Footer />

      {/* プロファイルが存在する場合のみ食事記録ボタンを表示 */}
      {profile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-slate-200 dark:border-slate-700 p-4 flex justify-center">
          <button
            onClick={() => setIsMealModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-200 flex items-center gap-2 text-lg"
            aria-label="食事を記録する"
          >
            <PlusCircleIcon className="h-6 w-6" />
            食事を記録する
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
