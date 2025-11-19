import React from 'react';

interface InputProps {
  label: string;
  type?: 'text' | 'tel' | 'password' | 'date' | 'email';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  icon?: React.ReactNode;
  required?: boolean;
}

export function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  icon,
  required = false,
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-gray-700 px-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full px-4 py-3 rounded-lg border bg-white
            transition-colors duration-200
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500/20'}
            ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : ''}
            focus:outline-none focus:ring-4
          `}
        />
      </div>
      {error && (
        <span className="text-red-500 px-1">{error}</span>
      )}
    </div>
  );
}
