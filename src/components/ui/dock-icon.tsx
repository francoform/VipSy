'use client';

import { motion } from 'framer-motion';
import { useAppContext } from '@/lib/context/app-context';

interface DockIconProps {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  isActive: boolean;
  onClick: () => void;
  badge?: string | number;
  category: string;
}

export const DockIcon: React.FC<DockIconProps> = ({ icon: Icon, label, isActive, onClick, badge }) => {
  const { isDark } = useAppContext();
  
  return (
    <div className="relative group">
      <motion.button
        onClick={onClick}
        whileHover={{ scale: isActive ? 1.15 : 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ scale: isActive ? 1.05 : 1 }}
        className={`
          relative p-2.5 rounded-xl transition-all duration-300 ease-out
          backdrop-blur-xl shadow-lg
          ${isActive 
            ? isDark
              ? 'bg-gradient-to-br from-violet-500/60 to-purple-600/60 shadow-violet-500/40'
              : 'bg-gradient-to-br from-blue-600/60 to-blue-700/60 shadow-blue-600/40'
            : isDark
              ? 'bg-violet-950/20 hover:bg-violet-950/30'
              : 'bg-blue-500/20 hover:bg-blue-500/30'
          }
        `}
        aria-label={label}
      >
        <Icon 
          size={isActive ? 22 : 20} 
          className="text-white transition-all duration-200" 
        />
        
        {badge && typeof badge === 'number' && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-lg animate-pulse bg-gradient-to-br from-red-500 to-red-600 text-white"
          >
            {badge > 9 ? '9+' : badge}
          </motion.div>
        )}
      </motion.button>
      
      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className={`
          backdrop-blur-sm text-xs px-3 py-1.5 rounded-lg whitespace-nowrap
          ${isDark 
            ? 'bg-violet-900/90 text-white' 
            : 'bg-white/90 text-blue-800'
          }
        `}>
          {label}
        </div>
      </div>
    </div>
  );
};