import React from 'react';
import { View } from '../App';
import { HomeIcon } from './icons/HomeIcon';

interface HeaderProps {
  setView: (view: View) => void;
  showHomeButton: boolean;
}

const Header: React.FC<HeaderProps> = ({ setView, showHomeButton }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            {/* アイコン */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-emerald-800 dark:text-emerald-300">胆嚢ケア</h1>
        </div>
        
        {/* ホームボタン（条件付きで表示） */}
        {showHomeButton && (
          <button
            onClick={() => {
              console.log("ホーム画面遷移");
              setView('home');
            }}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="ホームに戻る"
          >
            <HomeIcon className="h-6 w-6" />
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
