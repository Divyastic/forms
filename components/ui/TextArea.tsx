import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-semibold text-gray-700 ml-1">
        {label} {props.required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        className={`
          w-full rounded-lg border px-4 py-2.5 text-gray-800 shadow-sm transition-all duration-200
          focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none
          ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-200' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-red-500 ml-1 font-medium">{error}</p>}
    </div>
  );
};