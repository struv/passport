import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-engraved">
          {label}
        </label>
      )}
      <input
        className={`input-field ${error ? 'border-red-600' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="text-sm text-premium" style={{ color: 'var(--error)' }}>{error}</p>
      )}
    </div>
  );
};