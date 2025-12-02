
'use client';
import { Toaster as HotToaster, toast } from 'react-hot-toast';

export const Toaster = () => (
  <HotToaster
    position="top-right"
    toastOptions={{
      duration: 5000,
      style: {
        background: '#FFFFFF',
        color: '#0F172A',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
      success: {
        iconTheme: {
          primary: '#11A37F',
          secondary: '#FFFFFF',
        },
      },
      error: {
        iconTheme: {
          primary: '#EF4444',
          secondary: '#FFFFFF',
        },
      },
    }}
  />
);

export const useToast = () => {
  return toast;
};
