import { useRef } from 'react';

interface ErrorManager {
  showError: (message: string) => void;
  clearError: () => void;
}

export const useErrorManager = (): ErrorManager => {
  const lastErrorRef = useRef<string>('');
  const lastErrorTimeRef = useRef<number>(0);

  const showError = (message: string) => {
    const now = Date.now();
    const timeSinceLastError = now - lastErrorTimeRef.current;
    
    // Only show error if it's different from the last error or if more than 2 seconds have passed
    if (message !== lastErrorRef.current || timeSinceLastError > 2000) {
      lastErrorRef.current = message;
      lastErrorTimeRef.current = now;
      return true; // Allow the error to be shown
    }
    
    return false; // Prevent showing the error
  };

  const clearError = () => {
    lastErrorRef.current = '';
    lastErrorTimeRef.current = 0;
  };

  return { showError, clearError };
};
