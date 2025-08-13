'use client';

import {
  Home,
  Settings,
  Mail,
  Bot,
  Zap,
  BarChart3,
  Share2,
  Target,
  TrendingUp,
  Cloud,
  Store,
  Workflow
} from 'lucide-react';
import { DockIcon } from './dock-icon';
import { useAppContext } from '@/lib/context/app-context';

interface BottomDockProps {
  activeTab: string;
  setActiveTab?: (tab: string) => void;
}

export const BottomDock = ({ activeTab, setActiveTab }: BottomDockProps) => {
  const { isDark } = useAppContext();
  
  const tools = [
    { icon: Home, label: 'Dashboard', id: 'home', category: 'core' },
    { icon: Store, label: 'Marketplace', id: 'marketplace', category: 'core' },
    { icon: Mail, label: 'Email Hub', id: 'mail', badge: 12, category: 'core' },
    { icon: Cloud, label: 'Drive & Files', id: 'drive', category: 'core' },
    { icon: Bot, label: 'AI Tools', id: 'ai', category: 'ai' },
    { icon: Workflow, label: 'N8N Auto', id: 'automation', category: 'automation' },
    { icon: Zap, label: 'Flowise', id: 'flowise', category: 'ai' },
    { icon: Share2, label: 'Social Media', id: 'social', badge: 3, category: 'marketing' },
    { icon: Target, label: 'Campaigns', id: 'campaigns', category: 'marketing' },
    { icon: BarChart3, label: 'Analytics', id: 'analytics', category: 'analytics' },
    { icon: TrendingUp, label: 'Growth', id: 'growth', category: 'analytics' },
    { icon: Settings, label: 'Settings', id: 'settings', category: 'core' },
  ];

  const handleTabClick = (tabId: string) => {
    if (setActiveTab) {
      setActiveTab(tabId);
    }
  };

  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 px-4">
      <div className={`
        p-2.5 rounded-2xl backdrop-blur-xl shadow-lg
        ${isDark 
          ? 'bg-gradient-to-r from-white/20 to-white/15 shadow-white/10' 
          : 'bg-gradient-to-r from-white/60 to-white/40 shadow-blue-500/20'
        }
      `}>
        <div className="flex items-center gap-1.5 md:gap-2">
          {tools.map((tool) => (
            <DockIcon
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              isActive={activeTab === tool.id}
              onClick={() => handleTabClick(tool.id)}
              badge={tool.badge}
              category={tool.category}
            />
          ))}
        </div>
      </div>
    </div>
  );
};