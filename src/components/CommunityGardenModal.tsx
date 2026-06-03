'use client';

import { useEffect, useRef, useState } from 'react';

interface CommunityGardenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommunityGardenModal({ isOpen, onClose }: CommunityGardenModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          backgroundColor: 'rgba(42, 37, 34, 0.6)',
          backdropFilter: 'blur(4px)',
        }}
      />

      {/* Modal */}
      <div
        className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
        style={{
          width: '400px',
          height: '500px',
          backgroundImage: 'url(/assets/soil-texture.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          animation: 'card-swing 300ms ease-out forwards',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Inner card */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl p-8 shadow-lg"
          style={{
            width: '280px',
            backgroundColor: '#F5F0E8',
          }}
        >
          <img
            src="/assets/pixel-sprout.png"
            alt="Seedling"
            className="w-10 h-10 object-contain mb-4"
          />

          <p className="text-sm mb-1" style={{ color: '#6B6560' }}>
            Hello there!
          </p>
          <p className="text-base font-medium mb-1" style={{ color: '#E8732E' }}>
            Welcome to my community lab
          </p>
          <p className="text-xs mb-6" style={{ color: '#6B6560' }}>
            Drop your name and spark a connection!
          </p>

          <label
            className="block text-xs font-bold uppercase tracking-wider mb-3"
            style={{ color: '#2A2522' }}
          >
            What should we call you?
          </label>

          <div className="relative mb-4">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: '#D5D0C8' }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:border-accent-orange"
              style={{
                backgroundColor: '#F0EBE3',
                borderColor: '#D5D0C8',
                color: '#2A2522',
              }}
              onFocus={(e) => (e.target.style.borderColor = '#E8732E')}
              onBlur={(e) => (e.target.style.borderColor = '#D5D0C8')}
            />
          </div>

          <button
            className="w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-colors duration-200 hover:opacity-90"
            style={{ backgroundColor: '#F0A070' }}
          >
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
}
