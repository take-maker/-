import React, { useState } from 'react';
import { UserProfile, ProfileUpdateData } from '../types';
import { getAdviceForProfileUpdate } from '../services/geminiService';
import { XMarkIcon } from './icons/XMarkIcon';

interface UpdateProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onUpdate: (updatedProfile: UserProfile) => void;
}

const UpdateProfileModal: React.FC<UpdateProfileModalProps> = ({ profile, onClose, onUpdate }) => {
  const [formData, setFormData] = useState<ProfileUpdateData>({
    symptomChange: '',
    weightChange: '',
    lifeChange: '',
    medicalUpdate: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // AIからアドバイスを取得
      const newAdvice = await getAdviceForProfileUpdate(formData, profile);
      setAdvice(newAdvice);
      // ここで実際にプロファイルデータを更新するロジックを追加することも可能
      // 例: `changes` 配列にログを追加するなど
      const updatedProfile = {
        ...profile,
        lastUpdate: new Date().toISOString(),
      };
      onUpdate(updatedProfile);
    } catch (error) {
      console.error(error);
      // エラー時もとりあえずモーダルは閉じる
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg transform transition-all">
        <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">最近の様子を教えてください</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        
        {advice ? (
          // アドバイス表示画面
          <div className="p-6 text-center">
            <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400 mb-4">AIからのアドバイス</h3>
            <p className="text-slate-700 dark:text-slate-300 mb-6">{advice}</p>
            <button onClick={onClose} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg">
              閉じる
            </button>
          </div>
        ) : (
          // 入力フォーム画面
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              前回のご利用から時間が経ちました。最近の体調や生活の変化について、任意でご記入ください。
            </p>
            <div>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <label htmlFor="symptomChange" className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">症状の変化</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <input type="text" name="symptomChange" id="symptomChange" value={formData.symptomChange} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 dark:placeholder:text-slate-500" placeholder="例: 下痢が減った、お腹の張りが気になる" />
            </div>
            <div>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <label htmlFor="weightChange" className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">体重の変動</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <input type="text" name="weightChange" id="weightChange" value={formData.weightChange} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 dark:placeholder:text-slate-500" placeholder="例: 1kg増えた、変化なし" />
            </div>
            <div>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <label htmlFor="lifeChange" className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">生活の変化</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <textarea name="lifeChange" id="lifeChange" value={formData.lifeChange} onChange={handleChange} rows={2} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 dark:placeholder:text-slate-500" placeholder="例: 運動を始めた、仕事が忙しくなった" />
            </div>
            <div>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <label htmlFor="medicalUpdate" className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">医療的な更新</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <input type="text" name="medicalUpdate" id="medicalUpdate" value={formData.medicalUpdate} onChange={handleChange} className="w-full p-2 border border-slate-300 rounded-md bg-white text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 dark:placeholder:text-slate-500" placeholder="例: 新しい薬を飲み始めた、定期検診の結果" />
            </div>
            <div className="flex justify-end gap-4 pt-2">
              <button type="button" onClick={onClose} className="text-sm font-semibold text-slate-600 dark:text-slate-400 py-2 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
                スキップ
              </button>
              <button type="submit" disabled={isLoading} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-lg disabled:bg-slate-400">
                {isLoading ? '分析中...' : '更新してアドバイスをもらう'}
              </button>
            </div>
          </form>
        )}
      </div>
      {/* FIX: Removed unsupported <style jsx> block */}
    </div>
  );
};

export default UpdateProfileModal;