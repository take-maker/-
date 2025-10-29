import React from 'react';

interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ title, message, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-sm">
        <div className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{message}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-700 px-6 py-3 flex justify-end gap-3 rounded-b-lg">
          <button
            onClick={onCancel}
            className="text-sm font-semibold text-slate-700 dark:text-slate-200 py-2 px-4 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600"
          >
            キャンセル
          </button>
          <button
            onClick={onConfirm}
            className="text-sm font-semibold bg-emerald-600 text-white py-2 px-4 rounded-md hover:bg-emerald-700"
          >
            はい
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
