import React, { useRef } from 'react';

interface FileUploadProps {
  label: string;
  name: string;
  accept?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  onChange: (name: string, file: File | null) => void;
  file: File | null;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  name,
  accept,
  required,
  helperText,
  error,
  onChange,
  file,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onChange(name, e.target.files[0]);
    }
  };

  const handleClear = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onChange(name, null);
  };

  return (
    <div className="flex flex-col gap-2 w-full p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
      <label className="text-sm font-semibold text-gray-800">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {helperText && <p className="text-xs text-gray-500">{helperText}</p>}

      <div className="mt-1">
        {!file ? (
          <div className="inline-block">
             <input
              type="file"
              ref={fileInputRef}
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
              id={`file-upload-${name}`}
            />
            <label
              htmlFor={`file-upload-${name}`}
              className={`
                cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-md border bg-white text-brand-600 font-medium text-sm hover:bg-brand-50 transition-colors shadow-sm
                ${error ? 'border-red-300 text-red-600' : 'border-gray-300'}
              `}
            >
              <i className="fa-solid fa-arrow-up-from-bracket"></i>
              Add file
            </label>
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 bg-brand-50 border border-brand-200 rounded-md">
            <div className="flex items-center gap-3 overflow-hidden">
               <div className="bg-brand-100 p-2 rounded text-brand-600">
                  <i className="fa-regular fa-file-lines"></i>
               </div>
               <span className="text-sm text-gray-700 truncate font-medium">{file.name}</span>
               <span className="text-xs text-gray-500">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
            <button
              type="button"
              onClick={handleClear}
              className="text-gray-400 hover:text-red-500 transition-colors ml-2 p-1"
              aria-label="Remove file"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
        )}
      </div>
      
      {error && <p className="text-xs text-red-500 font-medium mt-1"><i className="fa fa-circle-exclamation mr-1"></i>{error}</p>}
    </div>
  );
};
