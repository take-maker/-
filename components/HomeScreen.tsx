import React from 'react';
import { View } from '../App';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { UserIcon } from './icons/UserIcon';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface HomeScreenProps {
  setView: (view: View) => void;
  onRecordMeal: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setView, onRecordMeal }) => {
  // ナビゲーションボタンのデータを配列で管理
  const navItems = [
    {
      icon: <ClipboardIcon className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />,
      title: '食事と症状の履歴を見る',
      description: '過去の食事記録とAIからのアドバイスを確認します。',
      action: () => {
        console.log("履歴画面遷移");
        setView('history');
      },
      ariaLabel: '食事と症状の履歴画面へ移動'
    },
    {
      icon: <UserIcon className="h-8 w-8 text-sky-600 dark:text-sky-400" />,
      title: '基本情報を入力・編集する',
      description: 'あなたの身体情報や生活習慣を登録・更新します。',
      action: () => {
        console.log("プロフィール画面遷移");
        setView('profile');
      },
      ariaLabel: '基本情報入力画面へ移動'
    },
    {
      icon: <PlusCircleIcon className="h-8 w-8 text-amber-600 dark:text-amber-400" />,
      title: '今日の食事を記録する',
      description: '食べたものを記録して、AIによる分析とアドバイスを受けます。',
      action: onRecordMeal,
      ariaLabel: '食事記録モーダルを開く'
    },
  ];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">ホーム</h2>
      <div className="space-y-4">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={item.action}
            aria-label={item.ariaLabel}
            className="w-full bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 flex items-center gap-6 text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <div className="flex-shrink-0">{item.icon}</div>
            <div className="flex-grow">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.description}</p>
            </div>
            <ArrowRightIcon className="h-6 w-6 text-slate-400 dark:text-slate-500 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
