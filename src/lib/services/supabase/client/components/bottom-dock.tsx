import React from 'react';
import { DockIcon } from './dock-icon';
import { cn } from '@/lib/utils';

interface DockTab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface BottomDockProps {
  tabs: DockTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className
}) => {
  return (
    <div className={cn(
      'fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50',
      className
    )}>
      <div className="flex items-center space-x-2 p-2 bg-white/20 dark:bg-gray-800/20 backdrop-blur-md border border-white/30 dark:border-gray-700/30 rounded-2xl shadow-xl">
        {tabs.map((tab) => (
          <DockIcon
            key={tab.id}
            icon={tab.icon}
            label={tab.label}
            isActive={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          />
        ))}
      </div>
    </div>
  );
};