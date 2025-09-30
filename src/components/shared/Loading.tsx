import React from 'react';

interface LoadingProps {
  message?: string;
}

export const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      <div className="loading-spinner rounded-full h-12 w-12 border-b-2" style={{ borderColor: 'var(--primary)' }}></div>
      <p className="text-premium" style={{ color: 'var(--text-primary)' }}>{message}</p>
    </div>
  );
};