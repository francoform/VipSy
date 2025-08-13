'use client';

import React from 'react';
import { ThemeToggle } from './theme-toggle';
import { User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface HeaderProps {
  user: { email?: string } | null;
  onSignOut: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onSignOut,
  className
}) => {
  return (
    <header className={cn(
      'sticky top-0 z-40 w-full border-b border-white/20 dark:border-gray-700/20 bg-white/10 dark:bg-gray-900/10 backdrop-blur-md',
      className
    )}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              VipSy
            </h1>
          </div>

          {/* User info and actions */}
          <div className="flex items-center space-x-4">
            {user && (
              <div className="hidden sm:flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {user.email}
                  </span>
                </div>
              </div>
            )}
            
            <ThemeToggle />
            
            {onSignOut && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onSignOut}
                className="h-9 w-9 rounded-full bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm border border-white/30 dark:border-gray-700/30 hover:bg-red-500/20 dark:hover:bg-red-500/20 transition-all duration-300"
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Se déconnecter</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};