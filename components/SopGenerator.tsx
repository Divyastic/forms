import React, { useState } from 'react';
import { generateSOP } from '../services/geminiService';

interface SopGeneratorProps {
  name: string;
  department: string;
  interests: string;
  onSopGenerated: (sop: string) => void;
}

export const SopGenerator: React.FC<SopGeneratorProps> = ({ name, department, interests, onSopGenerated }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!name || !department || !interests) {
      setError("Please fill in Name, Department, and Interests first.");
      return;
    }

    setLoading(true);
    setError('');
    try {
      const sop = await generateSOP(name, department, interests);
      onSopGenerated(sop);
    } catch (err) {
      setError("Failed to generate SOP. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-2 mb-4 p-4 bg-brand-50 rounded-lg border border-brand-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex-1">
        <h4 className="text-sm font-bold text-brand-900 flex items-center gap-2">
          <i className="fa-solid fa-wand-magic-sparkles text-brand-500"></i>
          AI Assistant
        </h4>
        <p className="text-xs text-brand-700 mt-1">
          Struggling with your Statement of Purpose? Fill out your interests above, and let our AI draft one for you instantly.
        </p>
        {error && <p className="text-xs text-red-600 mt-2 font-semibold"><i className="fa fa-circle-exclamation mr-1"></i>{error}</p>}
      </div>
      <button
        type="button"
        onClick={handleGenerate}
        disabled={loading}
        className={`
          whitespace-nowrap px-4 py-2 rounded-md text-sm font-medium text-white shadow-sm transition-all
          ${loading 
            ? 'bg-brand-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 active:scale-95'}
        `}
      >
        {loading ? (
          <>
            <i className="fa fa-circle-notch fa-spin mr-2"></i> Generating...
          </>
        ) : (
          <>
            Draft My SOP
          </>
        )}
      </button>
    </div>
  );
};