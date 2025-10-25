
import React from 'react';
import { PlusCircleIcon } from './icons/PlusCircleIcon';

const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md mt-8">
      <div className="bg-emerald-100 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-slate-800">BileBalanceへようこそ！</h2>
      <p className="mt-2 text-slate-600 max-w-md mx-auto">
        胆嚢摘出後の食事管理をサポートします。まずは、食べた食事を記録してみましょう。
        AIがあなたの食事を分析し、最適なアドバイスを提供します。
      </p>
      <p className="mt-6 text-slate-600">
        下の <span className="font-bold text-emerald-600">「食事を記録する」</span> ボタンから始めましょう。
      </p>
    </div>
  );
};

export default WelcomeMessage;
