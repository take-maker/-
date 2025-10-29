import React from 'react';
import { AnalysisResult, AnalysisScore } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface AnalysisModalProps {
  analysis: AnalysisResult;
  onClose: () => void;
}

// スコアに応じたスタイルとテキストを定義
const scoreStyles: { [key in AnalysisScore]: { icon: React.ReactNode; bgColor: string; textColor: string; title: string } } = {
  good: {
    icon: <CheckCircleIcon className="h-8 w-8" />,
    bgColor: 'bg-emerald-100 dark:bg-emerald-900',
    textColor: 'text-emerald-800 dark:text-emerald-200',
    title: '良好な食事です'
  },
  warning: {
    icon: <ExclamationTriangleIcon className="h-8 w-8" />,
    bgColor: 'bg-yellow-100 dark:bg-yellow-900',
    textColor: 'text-yellow-800 dark:text-yellow-200',
    title: '少し注意が必要です'
  },
  bad: {
    icon: <XCircleIcon className="h-8 w-8" />,
    bgColor: 'bg-red-100 dark:bg-red-900',
    textColor: 'text-red-800 dark:text-red-200',
    title: '改善が必要です'
  }
};

const AnalysisModal: React.FC<AnalysisModalProps> = ({ analysis, onClose }) => {
  const styles = scoreStyles[analysis.score];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md transform transition-all">
        <div className={`p-6 rounded-t-xl ${styles.bgColor} ${styles.textColor}`}>
          <div className="flex items-center gap-4">
            {styles.icon}
            <h2 className="text-2xl font-bold">{styles.title}</h2>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400">推定脂質量</h3>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{analysis.fatEstimate}g</p>
          </div>
          <div className="border-t dark:border-slate-700 pt-4">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">AIからのアドバイス</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.advice}</p>
          </div>
          <div className="border-t dark:border-slate-700 pt-4">
            <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">代替メニュー案</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{analysis.alternative}</p>
          </div>
        </div>
        <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-b-xl flex justify-end">
          <button
            onClick={onClose}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg transition-transform transform hover:scale-105"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisModal;
