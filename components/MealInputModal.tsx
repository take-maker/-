
import React, { useState } from 'react';
import { Meal, MealType } from '../types';
import { XMarkIcon } from './icons/XMarkIcon';

interface MealInputModalProps {
  onClose: () => void;
  onSubmit: (mealData: Omit<Meal, 'id' | 'timestamp' | 'analysis'>) => void;
}

const mealTypeOptions: { value: MealType; label: string }[] = [
  { value: 'breakfast', label: '朝食' },
  { value: 'lunch', label: '昼食' },
  { value: 'dinner', label: '夕食' },
  { value: 'snack', label: '間食' },
];

const MealInputModal: React.FC<MealInputModalProps> = ({ onClose, onSubmit }) => {
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit({ type: mealType, content });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-40 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-slate-800">食事の記録</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">食事のタイミング</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {mealTypeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setMealType(option.value)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg border-2 transition-colors ${
                    mealType === option.value
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="meal-content" className="block text-sm font-medium text-slate-700 mb-2">
              食事内容
            </label>
            <textarea
              id="meal-content"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="例: 鶏むね肉の蒸し料理、玄米ごはん、野菜スープ"
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
              required
            />
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={!content.trim()}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg shadow-md disabled:bg-slate-400 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
            >
              分析して記録
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MealInputModal;
