import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  helperText?: string;
}

export function Input({ 
  error = false, 
  helperText,
  className = '',
  ...props 
}: InputProps) {
  const errorClasses = error 
    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
    : 'border-border-soft focus:border-brand-primary focus:ring-brand-primary/20';
  
  return (
    <div className="w-full">
      <input 
        {...props} 
        className={`
          h-11 w-full px-4 rounded-xl border transition-all duration-200 
          focus:outline-none focus:ring-2 bg-surface-DEFAULT text-text-base
          placeholder:text-text-mute
          ${errorClasses}
          ${className}
        `} 
      />
      {helperText && (
        <p className={`mt-1 text-sm ${error ? 'text-red-600' : 'text-text-mute'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}
