import React, { useState } from 'react';
import { UserProfile, ActivityLevel } from '../types';
import ConfirmModal from './ConfirmModal';

interface ProfileScreenProps {
  profile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ profile, onSave }) => {
  // 初期状態を定義。既存のプロファイルがあればそれを使い、なければ空の値を設定
  const [formData, setFormData] = useState<Omit<UserProfile, 'lastUpdate'>>({
    age: profile?.age || '',
    gender: profile?.gender || '',
    weight: profile?.weight || '',
    surgeryDate: profile?.surgeryDate || '',
    mainSymptoms: profile?.mainSymptoms || '',
    allergies: profile?.allergies || '',
    activityLevel: profile?.activityLevel || '',
    otherConditions: profile?.otherConditions || '',
    goals: profile?.goals || '',
  });

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // フォームの入力値をハンドルする関数
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 保存ボタンがクリックされたときの処理
  const handleSaveClick = () => {
    // 入力エラーチェック（例：年齢や体重が数値であるか）
    if (formData.age && isNaN(Number(formData.age))) {
      alert("入力エラー: 年齢は数字で入力してください。");
      return;
    }
    if (formData.weight && isNaN(Number(formData.weight))) {
      alert("入力エラー: 体重は数字で入力してください。");
      return;
    }
    setIsConfirmModalOpen(true);
  };

  // 確認モーダルで「はい」が押されたときの最終的な保存処理
  const handleConfirmSave = () => {
    const newProfile: UserProfile = {
      ...formData,
      lastUpdate: new Date().toISOString(),
    };
    onSave(newProfile);
    setIsConfirmModalOpen(false);
  };

  // プロファイルがまだない（初回利用時）かどうかのフラグ
  const isFirstTime = !profile;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
        {isFirstTime ? '基本情報の登録' : '基本情報の編集'}
      </h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6">
        {isFirstTime 
          ? 'よりあなたに合ったアドバイスを提供するため、ご自身の情報をご入力ください。すべての項目は任意です。'
          : '登録情報を更新できます。'}
      </p>

      <form className="space-y-8">
        {/* 各セクションのフォーム */}
        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">1. 基本情報</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="age" className="block text-sm font-medium mb-1 dark:text-slate-300">年齢</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <input type="number" name="age" id="age" value={formData.age} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="例: 45" />
            </div>
            <div>
              <label htmlFor="gender" className="block text-sm font-medium mb-1 dark:text-slate-300">性別</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <select name="gender" id="gender" value={formData.gender} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none">
                <option value="">選択してください</option>
                <option value="male">男性</option>
                <option value="female">女性</option>
                <option value="other">その他</option>
              </select>
            </div>
            <div>
              <label htmlFor="weight" className="block text-sm font-medium mb-1 dark:text-slate-300">体重 (kg)</label>
              {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
              <input type="number" name="weight" id="weight" value={formData.weight} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="例: 55.5" step="0.1" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">2. 手術日</h3>
          <div>
            <label htmlFor="surgeryDate" className="block text-sm font-medium mb-1 dark:text-slate-300">胆嚢摘出手術を受けた日</label>
            {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
            <input type="date" name="surgeryDate" id="surgeryDate" value={formData.surgeryDate} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none" />
          </div>
        </section>
        
        {/* ... 他のセクションも同様に ... */}
        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">3. 主な症状</h3>
          {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
          <textarea name="mainSymptoms" value={formData.mainSymptoms} onChange={handleChange} rows={3} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="術後、特に気になる症状があればご記入ください（例: 下痢、腹痛など）" />
        </section>
        
        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">4. アレルギー</h3>
          {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
          <textarea name="allergies" value={formData.allergies} onChange={handleChange} rows={2} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="食物アレルギーがあればご記入ください" />
        </section>

        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">5. 運動習慣</h3>
          {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
           <select name="activityLevel" value={formData.activityLevel} onChange={handleChange} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none">
             <option value="">選択してください</option>
             <option value="sedentary">ほとんど運動しない</option>
             <option value="light">軽い運動（週1-2回）</option>
             <option value="moderate">中程度の運動（週3-4回）</option>
             <option value="active">活発な運動（週5回以上）</option>
           </select>
        </section>

        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">6. その他の健康情報</h3>
          {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
          <textarea name="otherConditions" value={formData.otherConditions} onChange={handleChange} rows={3} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="他に持病や服用中の薬などがあればご記入ください" />
        </section>

        <section>
          <h3 className="text-lg font-semibold border-b pb-2 mb-4 dark:border-slate-700">7. アプリで達成したいこと</h3>
          {/* FIX: Replaced unsupported <style jsx> with Tailwind CSS classes. */}
          <textarea name="goals" value={formData.goals} onChange={handleChange} rows={3} className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500" placeholder="このアプリを使って達成したい目標をご記入ください（例: 下痢を改善したい、健康的な体重を維持したい）" />
        </section>

        <div className="flex justify-end gap-4 pt-4">
          {isFirstTime && (
            <button type="button" onClick={() => onSave({ ...formData, lastUpdate: new Date().toISOString() })} className="text-sm font-semibold text-slate-600 dark:text-slate-400 py-2 px-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
              今は入力しない
            </button>
          )}
          <button type="button" onClick={handleSaveClick} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-lg">
            保存する
          </button>
        </div>
      </form>
      
      {/* FIX: Removed unsupported <style jsx> block */}
      
      {isConfirmModalOpen && (
        <ConfirmModal
          title="情報を保存しますか？"
          message="入力された内容でプロフィールを保存します。"
          onConfirm={handleConfirmSave}
          onCancel={() => setIsConfirmModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ProfileScreen;