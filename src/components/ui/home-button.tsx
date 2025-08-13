'use client';

import React from 'react';
import { Home } from 'lucide-react';
import Link from 'next/link';

interface HomeButtonProps {
  isDark: boolean;
}

export const HomeButton: React.FC<HomeButtonProps> = ({ isDark }) => {
  return (
    <div className="fixed top-28 right-4 z-50">
      <Link href="/">
        <button
          className={`
            w-12 h-12 rounded-full transition-all duration-300 ease-in-out flex items-center justify-center
            ${isDark 
              ? 'bg-gradient-to-br from-violet-600/30 to-purple-500/30 backdrop-blur-xl border border-violet-400/30 hover:from-violet-500/40 hover:to-purple-400/40' 
              : 'bg-gradient-to-br from-violet-200/50 to-purple-300/50 backdrop-blur-xl border border-violet-300/30 hover:from-violet-300/60 hover:to-purple-400/60'
            }
          `}
        >
          <Home size={20} className={isDark ? 'text-violet-200' : 'text-violet-700'} />
        </button>
      </Link>
    </div>
  );
};