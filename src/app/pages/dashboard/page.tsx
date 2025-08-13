'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, signOut } from '@/lib/services/supabase/client/auth';
import { Header } from '@/lib/services/supabase/client/components/header';
import { BottomDock } from '@/lib/services/supabase/client/components/bottom-dock';
import { GlassCard } from '@/lib/services/supabase/client/components/glass-card';
import { ThemeToggle } from '@/lib/services/supabase/client/components/theme-toggle';
import { Home, Settings, MessageSquare, Calendar, FileText, Users, BarChart3 } from 'lucide-react';

interface DashboardTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        if (!currentUser) {
          router.push('/pages/auth/login');
          return;
        }
        setUser(currentUser);
      } catch (error) {
        console.error('Error checking user:', error);
        router.push('/pages/auth/login');
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, [router]);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/pages/auth/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const tabs: DashboardTab[] = [
    {
      id: 'home',
      label: 'Accueil',
      icon: <Home className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GlassCard className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Utilisateurs</h3>
                  <p className="text-gray-600 dark:text-gray-400">1,234 actifs</p>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Revenus</h3>
                  <p className="text-gray-600 dark:text-gray-400">€12,345</p>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <FileText className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Projets</h3>
                  <p className="text-gray-600 dark:text-gray-400">42 en cours</p>
                </div>
              </div>
            </GlassCard>
          </div>
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold mb-4">Bienvenue, {user?.email} !</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Voici votre tableau de bord VipSy avec un design glassmorphism moderne.
              Explorez les différentes sections en utilisant la navigation en bas de l&apos;écran.
            </p>
          </GlassCard>
        </div>
      )
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: <MessageSquare className="w-5 h-5" />,
      content: (
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold mb-4">Messages</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Votre centre de messagerie. Ici vous pourrez gérer toutes vos conversations.
          </p>
        </GlassCard>
      )
    },
    {
      id: 'calendar',
      label: 'Calendrier',
      icon: <Calendar className="w-5 h-5" />,
      content: (
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold mb-4">Calendrier</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Gérez vos événements et rendez-vous depuis cette section.
          </p>
        </GlassCard>
      )
    },
    {
      id: 'settings',
      label: 'Paramètres',
      icon: <Settings className="w-5 h-5" />,
      content: (
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold mb-4">Paramètres</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Thème</span>
              <ThemeToggle />
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleSignOut}
                className="px-4 py-2 bg-red-500/20 text-red-600 rounded-lg hover:bg-red-500/30 transition-colors"
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </GlassCard>
      )
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <GlassCard className="p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-center text-gray-600 dark:text-gray-400">Chargement...</p>
        </GlassCard>
      </div>
    );
  }

  const currentTab = tabs.find(tab => tab.id === activeTab) || tabs[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header user={user} onSignOut={handleSignOut} />
      
      <main className="container mx-auto px-4 py-8 pb-24">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {currentTab.label}
          </h1>
        </div>
        
        {currentTab.content}
      </main>

      <BottomDock
        tabs={tabs.map(tab => ({
          id: tab.id,
          label: tab.label,
          icon: tab.icon
        }))}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}