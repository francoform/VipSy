'use client';

import React, { useState } from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { AuthModal } from '@/components/auth/auth-modal';

interface AuthToggleProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  isDark: boolean;
}

export const AuthToggle: React.FC<AuthToggleProps> = ({ isLoggedIn, setIsLoggedIn, isDark }) => {
  const [showModal, setShowModal] = useState(false);
  const [isSliding, setIsSliding] = useState(false);

  const handleToggle = () => {
    if (isLoggedIn) {
      // Si connecté, déconnecter immédiatement
      setIsLoggedIn(false);
    } else {
      // Si pas connecté, démarrer l'animation de slide et ouvrir la modal
      setIsSliding(true);
      setTimeout(() => {
        setShowModal(true);
        // Garder l'état "sliding" tant que la modal est ouverte
      }, 300);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setIsSliding(false); // Remettre le bouton en vert seulement après fermeture
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    handleModalClose();
  };

  return (
    <>
      <button
        onClick={handleToggle}
        className={`
          relative w-16 h-8 rounded-full p-1 transition-all duration-300 ease-in-out
          ${isDark 
            ? 'bg-gradient-to-r from-emerald-600/30 to-green-500/30 backdrop-blur-xl border border-emerald-400/30' 
            : 'bg-gradient-to-r from-emerald-200/50 to-green-300/50 backdrop-blur-xl border border-emerald-300/30'
          }
          ${(isSliding || showModal) ? 'scale-110' : 'scale-100'}
        `}
      >
        <div
          className={`
            w-6 h-6 rounded-full transition-all duration-300 ease-in-out shadow-lg backdrop-blur-sm
            flex items-center justify-center
            ${isLoggedIn
              ? isDark
                ? 'transform translate-x-8 bg-gradient-to-br from-red-400 to-red-500 text-white'
                : 'transform translate-x-8 bg-gradient-to-br from-red-400 to-red-500 text-white'
              : (isSliding || showModal)
                ? isDark
                  ? 'transform translate-x-4 bg-gradient-to-br from-yellow-400 to-orange-400 text-gray-800'
                  : 'transform translate-x-4 bg-gradient-to-br from-yellow-400 to-orange-400 text-gray-800'
                : isDark
                  ? 'transform translate-x-0 bg-gradient-to-br from-emerald-400 to-green-400 text-gray-800'
                  : 'transform translate-x-0 bg-gradient-to-br from-emerald-400 to-green-400 text-gray-800'
            }
          `}
        >
          {isLoggedIn ? (
            <LogOut size={12} />
          ) : (
            <LogIn size={12} />
          )}
        </div>
      </button>

      <AuthModal 
        isOpen={showModal} 
        onClose={handleModalClose} 
        onLoginSuccess={handleLoginSuccess}
        isDark={isDark}
      />
    </>
  );
};