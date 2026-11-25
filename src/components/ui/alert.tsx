'use client';

import React, { useState } from 'react';
import { AlertCircle, X } from './icons';

export type AlertVariant = 'success' | 'error';

export interface AlertProps {
  title: string;
  description: string;
  show: boolean;
  variant?: AlertVariant;
  onClose?: () => void;
}

export function Alert({
  title,
  description,
  show,
  variant = 'success',
  onClose,
}: AlertProps) {
  const [render, setRender] = useState(show);

  if (show && !render) {
    setRender(true);
  }

  const onAnimationEnd = () => {
    if (!show) setRender(false);
  };

  if (!render) return null;

  const isError = variant === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)] w-full sm:w-[380px]"
    >
      <style>{`
        @keyframes slideInFade {
          0% { opacity: 0; transform: translateY(-10px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes slideOutFade {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-10px) scale(0.98); }
        }
        .animate-alert-in {
          animation: slideInFade 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-alert-out {
          animation: slideOutFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
      <div
        onAnimationEnd={onAnimationEnd}
        className={`bg-white border shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[14px] p-4 flex items-start space-x-3 ${
          isError ? 'border-red-200/90' : 'border-neutral-200/80'
        } ${show ? 'animate-alert-in' : 'animate-alert-out'}`}
      >
        <div className="flex-shrink-0 mt-0.5">
          {isError ? (
            <AlertCircle className="w-5 h-5 text-red-500" />
          ) : (
            <svg
              className="w-5 h-5 text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-semibold text-neutral-900 leading-tight">
            {title}
          </p>
          <p className="text-[13px] text-neutral-500 mt-1 leading-snug">
            {description}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss alert"
            className="flex-shrink-0 text-neutral-400 hover:text-neutral-600 transition-colors p-0.5 rounded-sm focus:outline-none"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
