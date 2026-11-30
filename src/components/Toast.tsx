import React from 'react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toastMessage, dismissToast, navigate } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-deep-navy text-light-on-primary border border-primary-blue rounded-md shadow-lg px-4 py-3 flex items-center gap-3"
    >
      <span className="material-symbols-outlined text-title-md text-success-container shrink-0" aria-hidden="true">
        check_circle
      </span>
      <p className="font-body text-body-sm flex-1">{toastMessage}</p>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          navigate('/cart');
        }}
        className="font-label text-label-md text-light-secondary-container hover:underline whitespace-nowrap shrink-0"
      >
        View Cart
      </button>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-light-on-primary/80 hover:text-light-on-primary inline-flex items-center justify-center"
      >
        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  );
};
