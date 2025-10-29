import React, { useState } from 'react';
import { Symptom, SymptomType, SymptomSeverity } from '../types';

interface SymptomLoggerProps {
  mealId: string;
  onSubmit: (symptom: Omit<Symptom, 'id' | 'timestamp'>) => void;
}

const symptomOptions: { value: SymptomType; label: string }[] = [
  { value: 'diarrhea', label: '下痢' },
  { value: 'stomach_pain', label: '腹痛' },
  { value: 'bloating', label: '腹部膨満感' },
  { value: 'nausea', label: '吐き気' },
  { value: 'indigestion', label: '消化不良' },
  { value: 'constipation', label: '便秘' },
  { value: 'other', label: 'その他' },
];

const severityOptions: { value: SymptomSeverity; label: string }[] = [
  { value: 'mild', label: '軽度' },
  { value: 'moderate', label: '中等度' },
  { value: 'severe', label: '重度' },
];

const SymptomLogger: React.FC<SymptomLoggerProps> = ({ mealId, onSubmit }) => {
  const [symptomType, setSymptomType] = useState<SymptomType>('diarrhea');
  const [severity, setSeverity] = useState<SymptomSeverity>('mild');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ mealId, type: symptomType, severity, notes });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-sky-50 dark:bg-sky-900/50 p-4 rounded-lg space-y-4">
      <h3 className="font-semibold text-slate-800 dark:text-slate-200">症状の記録</h3>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">症状の種類</label>
        <select
          value={symptomType}
          onChange={(e) => setSymptomType(e.target.value as SymptomType)}
          className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600"
        >
          {symptomOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      </div>
       <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">症状の程度</label>
        <div className="flex gap-2">
            {severityOptions.map(opt => (
                <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSeverity(opt.value)}
                    className={`flex-1 text-sm py-2 rounded-md transition-colors ${severity === opt.value ? 'bg-sky-500 text-white' : 'bg-white hover:bg-sky-100 dark:bg-slate-700 dark:hover:bg-slate-600'}`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
      </div>
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">メモ (任意)</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full p-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          placeholder="具体的な状況などを記録できます"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-md"
      >
        この内容で記録
      </button>
    </form>
  );
};

export default SymptomLogger;
