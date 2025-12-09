import React from 'react';

interface Option {
  label: string;
  value: string;
}

interface RadioGroupProps {
  label: string;
  name: string;
  options: Option[];
  value: string;
  otherValue?: string;
  onChange: (name: string, value: string) => void;
  onOtherChange?: (name: string, value: string) => void;
  error?: string;
  required?: boolean;
  hasOther?: boolean;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  name,
  options,
  value,
  otherValue,
  onChange,
  onOtherChange,
  error,
  required,
  hasOther
}) => {
  return (
    <div className="flex flex-col gap-3 w-full p-1">
      <label className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <div className="space-y-3">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={value === opt.value}
                onChange={(e) => onChange(name, e.target.value)}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-gray-300 checked:border-brand-600 checked:bg-white transition-all"
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-brand-600 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
            </div>
            <span className="text-sm text-gray-700 group-hover:text-gray-900">{opt.label}</span>
          </label>
        ))}

        {hasOther && (
          <div className="flex items-center gap-3 cursor-pointer group">
             <div className="relative flex items-center">
              <input
                type="radio"
                name={name}
                value="Other"
                checked={value === 'Other'}
                onChange={(e) => onChange(name, e.target.value)}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-gray-300 checked:border-brand-600 checked:bg-white transition-all"
              />
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-brand-600 opacity-0 peer-checked:opacity-100 transition-opacity"></div>
            </div>
            <div className="flex items-center gap-2 flex-1">
               <span className="text-sm text-gray-700 shrink-0">Other:</span>
               <input 
                 type="text"
                 value={otherValue || ''}
                 onChange={(e) => onOtherChange && onOtherChange('qualificationOther', e.target.value)}
                 onFocus={() => onChange(name, 'Other')}
                 className="flex-1 border-b border-gray-300 focus:border-brand-500 focus:outline-none py-1 text-sm text-gray-800 bg-transparent transition-colors"
               />
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-500 font-medium ml-1">{error}</p>}
    </div>
  );
};
