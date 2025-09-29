import React from 'react';

interface LoadingProps {
  message?: string;
}

export const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-800"></div>
      <p className="text-gray-600">{message}</p>
    </div>
  );
};