'use client';

import React, { useState } from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/lib/context/app-context';
import { AuthModal } from '@/components/auth/auth-modal';

export const AuthToggle = () => {
  const { isDark, isLoggedIn, setIsLoggedIn } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [isSliding, setIsSliding] = useState(false);

  const handleToggle = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
    } else {
      setIsSliding(true);
      setTimeout(() => {
        setShowModal(true);
      }, 300);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setIsSliding(false);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowModal(false);
    setIsSliding(false);
  };

  return (
    <>
      <div className="fixed top-6 right-6 z-40">
        <motion.button
          onClick={handleToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`
            relative w-16 h-8 rounded-full p-1 transition-all duration-500 ease-in-out
            backdrop-blur-xl shadow-lg
            ${isDark 
              ? 'bg-gradient-to-r from-emerald-600/30 to-green-500/30 shadow-emerald-500/20' 
              : 'bg-gradient-to-r from-white/60 to-gray-100/60 shadow-glass-light'
            }
            ${(isSliding || showModal) ? 'scale-110' : 'scale-100'}
          `}
        >
          <motion.div
            layout
            className={`
              w-6 h-6 rounded-full transition-all duration-500 ease-in-out flex items-center justify-center
              ${isLoggedIn 
                ? isDark
                  ? 'translate-x-8 bg-gradient-to-br from-red-400 to-red-500 shadow-lg shadow-red-500/50'
                  : 'translate-x-8 bg-gradient-to-br from-primary to-red-400 shadow-lg shadow-primary/30'
                : (isSliding || showModal)
                  ? isDark
                    ? 'translate-x-4 bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/50'
                    : 'translate-x-4 bg-gradient-to-br from-accent to-orange-400 shadow-lg shadow-accent/30'
                  : isDark
                    ? 'translate-x-0 bg-gradient-to-br from-emerald-400 to-green-500 shadow-lg shadow-emerald-500/30'
                    : 'translate-x-0 bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-400/30'
              }
            `}
          >
            <motion.div
              key={isLoggedIn ? 'logout' : 'login'}
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {isLoggedIn ? (
                <LogOut size={14} className="text-white" />
              ) : (
                <LogIn size={14} className="text-white" />
              )}
            </motion.div>
          </motion.div>
        </motion.button>
      </div>

      <AuthModal 
        isOpen={showModal} 
        onClose={handleModalClose}
        onLoginSuccess={handleLoginSuccess}
        isDark={isDark}
      />
    </>
  );
};
// Supprimer l'import inutilisé Button à la ligne 5