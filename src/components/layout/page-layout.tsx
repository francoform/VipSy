'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AuthToggle } from '@/components/ui/auth-toggle';
import { BottomDock } from '@/components/ui/bottom-dock';
import { useAppContext } from '@/lib/context/app-context';

interface PageLayoutProps {
  children: React.ReactNode;
  activeTab: string;
}

export const PageLayout = ({ children, activeTab: initialActiveTab }: PageLayoutProps) => {
  const { isDark } = useAppContext();
  const [activeTab, setActiveTab] = useState(initialActiveTab);

  return (
    <div className={`
      min-h-screen transition-all duration-500
      ${isDark 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-light via-white to-sidebarBg'
      }
    `}>
      {/* Background animé */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className={`
            absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl
            ${isDark ? 'bg-purple-500/20' : 'bg-primary/10'}
          `}
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className={`
            absolute top-3/4 right-1/4 w-80 h-80 rounded-full blur-3xl
            ${isDark ? 'bg-violet-500/20' : 'bg-secondary/10'}
          `}
        />
      </div>

      {/* Composants fixes */}
      <ThemeToggle />
      <AuthToggle />
      
      {/* Contenu principal */}
      {children}
      
      {/* Menu fixe */}
      <BottomDock activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};