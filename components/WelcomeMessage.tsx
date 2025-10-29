import React from 'react';

interface WelcomeMessageProps {
  isHistoryEmpty?: boolean;
}

const WelcomeMessage: React.FC<WelcomeMessageProps> = ({ isHistoryEmpty = false }) => {
  return (
    <div className="text-center bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md mt-8">
      <div className="bg-emerald-100 dark:bg-emerald-900 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
        {isHistoryEmpty ? "まだ記録がありません" : "胆嚢ケアへようこそ！"}
      </h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-md mx-auto">
        {isHistoryEmpty 
          ? "まずは下のボタンから今日の食事を記録してみましょう。あなたの健康管理をサポートします。"
          : "胆嚢摘出後の食事管理をサポートします。食べた食事を記録すると、AIが分析して最適なアドバイスを提供します。"
        }
      </p>
      <p className="mt-6 text-slate-600 dark:text-slate-400">
        下の <span className="font-bold text-emerald-600 dark:text-emerald-400">「食事を記録する」</span> ボタンから始めましょう。
      </p>
    </div>
  );
};

export default WelcomeMessage;
