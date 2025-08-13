'use client';

import { Sun, Moon } from 'lucide-react';
import { useAppContext } from '@/lib/context/app-context';
import { motion } from 'framer-motion';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useAppContext();

  return (
    <div className="fixed top-16 right-6 z-50">
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative w-16 h-8 rounded-full p-1 transition-all duration-500 ease-in-out
          backdrop-blur-xl shadow-lg
          ${isDark 
            ? 'bg-gradient-to-r from-violet-600/30 to-purple-500/30 shadow-violet-500/20' 
            : 'bg-gradient-to-r from-white/60 to-blue-100/60 shadow-blue-500/20'
          }
        `}
      >
        <motion.div
          layout
          className={`
            w-6 h-6 rounded-full transition-all duration-500 ease-in-out flex items-center justify-center
            ${isDark 
              ? 'translate-x-8 bg-gradient-to-br from-violet-400 to-purple-500 shadow-lg shadow-violet-500/50' 
              : 'translate-x-0 bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/30'
            }
          `}
        >
          <motion.div
            key={isDark ? 'moon' : 'sun'}
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {isDark ? (
              <Moon size={14} className="text-white" />
            ) : (
              <Sun size={14} className="text-white" />
            )}
          </motion.div>
        </motion.div>
      </motion.button>
    </div>
  );
};