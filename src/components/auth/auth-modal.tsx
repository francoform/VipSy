'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Eye, EyeOff, Building, MapPin, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { signInWithGoogleSupabase } from '@/lib/services/google-oauth';
import { signInWithFacebookSupabase } from '@/lib/services/facebook-oauth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
  isDark: boolean;
}

// Custom Input avec effet néon fin
const GlowInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { isDark: boolean }>(
  ({ className, type, isDark, ...props }, ref) => {
    return (
      <input
        type={type}
        className={`
          flex h-12 w-full rounded-md px-3 py-2 text-sm transition-all duration-300
          file:border-0 file:bg-transparent file:text-sm file:font-medium 
          disabled:cursor-not-allowed disabled:opacity-50
          ${isDark 
            ? 'bg-violet-900/30 text-violet-100 placeholder:text-violet-400/60 border border-violet-400/20 focus:border-violet-400/60 focus:shadow-[0_0_8px_rgba(139,92,246,0.3)]' 
            : 'bg-violet-50/50 text-violet-800 placeholder:text-violet-500/60 border border-violet-200/40 focus:border-violet-400/60 focus:shadow-[0_0_8px_rgba(139,92,246,0.2)]'
          }
          backdrop-blur-sm outline-none
          ${className}
        `}
        ref={ref}
        {...props}
      />
    );
  }
);

GlowInput.displayName = "GlowInput";

// Icônes SVG pour les réseaux sociaux
const GoogleIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 12.06C22 6.48 17.52 2 11.94 2 6.36 2 1.88 6.48 1.88 12.06c0 5.01 3.66 9.17 8.44 9.94v-7.03H7.9v-2.9h2.42V9.41c0-2.39 1.42-3.71 3.6-3.71 1.04 0 2.13.19 2.13.19v2.34h-1.2c-1.18 0-1.55.73-1.55 1.48v1.77h2.64l-.42 2.9h-2.22v7.03c4.78-.77 8.44-4.93 8.44-9.94z"/>
  </svg>
);

const MicrosoftIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1" y="1" width="10" height="10" fill="#F25022" />
    <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
    <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
    <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
  </svg>
);

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, isDark }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [accountType, setAccountType] = useState<'standard' | 'organizer'>('standard');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    companyName: '',
    siret: '',
    address: '',
    website: '',
    description: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithGoogleSupabase();
    } catch (error) {
      console.error('Erreur lors de la connexion Google:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFacebookSignIn = async () => {
    try {
      setIsLoading(true);
      await signInWithFacebookSupabase();
    } catch (error) {
      console.error('Erreur lors de la connexion Facebook:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const socialButtons = [
    {
      name: 'Google',
      icon: GoogleIcon,
      className: 'bg-white/95 text-gray-800 hover:bg-white border-gray-200/50',
      colors: 'text-gray-700',
      onClick: handleGoogleSignIn,
      enabled: true
    },
    {
      name: 'Facebook',
      icon: FacebookIcon,
      className: 'bg-[#1877F2] text-white hover:bg-[#166FE5] border-[#1877F2]/50',
      colors: 'text-white',
      onClick: handleFacebookSignIn,
      enabled: true
    },
    {
      name: 'Microsoft',
      icon: MicrosoftIcon,
      className: 'bg-white/95 text-gray-900 hover:bg-white border-gray-200/60 opacity-50 cursor-not-allowed',
      colors: 'text-gray-900',
      onClick: () => console.log('Microsoft Sign-In coming soon...'),
      enabled: false
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 backdrop-blur-md bg-black/40"
            onClick={onClose}
          />
          
          {/* Modal - Centrage parfait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <Card 
                variant="glass" 
                className={`
                  relative overflow-hidden
                  ${isDark 
                    ? 'bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-violet-900/80 border-violet-400/30' 
                    : 'bg-gradient-to-br from-white/80 via-violet-50/80 to-yellow-50/80 border-violet-300/30'
                  }
                  backdrop-blur-xl shadow-2xl
                `}
              >
                {/* Floating orbs pour effet glassmorphism */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full opacity-20 blur-xl" />
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl" />
                
                {/* Close button - position sticky */}
                <div className="sticky top-0 z-20 flex justify-end p-4 pb-0">
                  <button
                    onClick={onClose}
                    className={`
                      p-2 rounded-full transition-all duration-200
                      ${isDark 
                        ? 'text-violet-300 hover:bg-violet-400/20 bg-slate-900/50 backdrop-blur-sm' 
                        : 'text-violet-600 hover:bg-violet-100/50 bg-white/50 backdrop-blur-sm'
                      }
                      shadow-lg border
                      ${isDark ? 'border-violet-400/20' : 'border-violet-200/30'}
                    `}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Contenu scrollable */}
                <div className="px-8 pb-8">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <motion.h2 
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className={`
                        text-3xl font-bold mb-2
                        ${isDark 
                          ? 'bg-gradient-to-r from-violet-300 to-yellow-300 bg-clip-text text-transparent' 
                          : 'bg-gradient-to-r from-violet-600 to-yellow-600 bg-clip-text text-transparent'
                        }
                      `}
                    >
                      {activeTab === 'login' ? 'Connexion' : 'Inscription'}
                    </motion.h2>
                    <p className={`
                      text-sm
                      ${isDark ? 'text-violet-200/70' : 'text-violet-700/70'}
                    `}>
                      {activeTab === 'login' 
                        ? 'Accédez à votre espace VIP' 
                        : 'Rejoignez la communauté VipSy'
                      }
                    </p>
                  </div>

                  {/* Tab switcher */}
                  <div className={`
                    flex p-1 mb-6 rounded-xl
                    ${isDark 
                      ? 'bg-violet-900/30 border border-violet-400/20' 
                      : 'bg-violet-100/50 border border-violet-200/30'
                    }
                  `}>
                    {['login', 'signup'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab as 'login' | 'signup')}
                        className={`
                          flex-1 py-2 px-4 text-sm font-medium rounded-lg transition-all duration-200
                          ${activeTab === tab
                            ? isDark
                              ? 'bg-violet-500/30 text-violet-100 shadow-lg border border-violet-400/30'
                              : 'bg-white/70 text-violet-700 shadow-lg border border-violet-200/50'
                            : isDark
                              ? 'text-violet-300/70 hover:text-violet-200'
                              : 'text-violet-600/70 hover:text-violet-800'
                          }
                        `}
                      >
                        {tab === 'login' ? 'Connexion' : 'Inscription'}
                      </button>
                    ))}
                  </div>

                  {/* Social Login Buttons */}
                  <div className="space-y-3 mb-6">
                    <p className={`text-center text-sm ${isDark ? 'text-violet-200/70' : 'text-violet-700/70'}`}>
                      Connectez-vous avec
                    </p>
                    
                    <div className="grid grid-cols-3 gap-3">
                      {socialButtons.map((social) => (
                        <motion.button
                          key={social.name}
                          whileHover={social.enabled ? { scale: 1.02 } : {}}
                          whileTap={social.enabled ? { scale: 0.98 } : {}}
                          onClick={social.enabled ? social.onClick : undefined}
                          disabled={!social.enabled || isLoading}
                          className={`
                            group relative flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg 
                            border transition-all duration-200 text-sm font-medium
                            ${social.className}
                            ${!social.enabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                          `}
                        >
                          <social.icon size={16} />
                          {/* Nom visible sur écrans moyens et plus */}
                          <span className="hidden md:inline truncate">{social.name}</span>
                          
                          {/* Tooltip pour mobile */}
                          <div className="md:hidden absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                            <div className={`
                              backdrop-blur-sm text-xs px-2 py-1 rounded-lg whitespace-nowrap border
                              ${isDark 
                                ? 'bg-violet-900/90 text-violet-100 border-violet-400/30' 
                                : 'bg-white/90 text-gray-800 border-gray-200/40'
                              }
                            `}>
                              {social.name}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 flex items-center ${isDark ? 'text-violet-400/30' : 'text-violet-300/50'}`}>
                      <div className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className={`
                        px-4 py-1 rounded-full backdrop-blur-sm
                        ${isDark 
                          ? 'bg-slate-900/50 text-violet-200/70 border border-violet-400/20' 
                          : 'bg-white/70 text-violet-700/70 border border-violet-200/30'
                        }
                      `}>
                        ou avec votre email
                      </span>
                    </div>
                  </div>

                  {/* Form */}
                  <motion.form 
                    className="space-y-4"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {/* Login Form */}
                    {activeTab === 'login' ? (
                      <>
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Adresse email
                          </label>
                          <GlowInput
                            type="email"
                            placeholder="votre@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            isDark={isDark}
                            className="w-full"
                          />
                        </div>
                        
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Mot de passe
                          </label>
                          <div className="relative">
                            <GlowInput
                              type={showPassword ? 'text' : 'password'}
                              placeholder="••••••••"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              isDark={isDark}
                              className="w-full pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'} hover:opacity-70 transition-opacity`}
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* Signup Form */
                      <>
                        {/* Account Type Selection */}
                        <div className="mb-6">
                          <label className={`block text-sm font-medium mb-3 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Type de compte
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { key: 'standard', label: 'Standard', desc: 'Participation aux événements', icon: '👤' },
                              { key: 'organizer', label: 'Organisateur', desc: 'Je souhaite proposer des événements', icon: '🎪' }
                            ].map((type) => (
                              <motion.button
                                key={type.key}
                                type="button"
                                onClick={() => setAccountType(type.key as 'standard' | 'organizer')}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`
                                  p-4 rounded-xl border transition-all duration-200 text-left
                                  ${accountType === type.key
                                    ? isDark
                                      ? 'bg-violet-500/20 border-violet-400/50 shadow-lg shadow-violet-500/20'
                                      : 'bg-violet-100/70 border-violet-300/70 shadow-lg shadow-violet-200/50'
                                    : isDark
                                      ? 'bg-violet-950/20 border-violet-400/20 hover:bg-violet-950/30'
                                      : 'bg-white/40 border-violet-200/40 hover:bg-white/60'
                                  }
                                `}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">{type.icon}</span>
                                  <div>
                                    <div className={`font-medium ${isDark ? 'text-violet-100' : 'text-violet-800'}`}>
                                      {type.label}
                                    </div>
                                    <div className={`text-xs ${isDark ? 'text-violet-200/70' : 'text-violet-600/70'}`}>
                                      {type.desc}
                                    </div>
                                  </div>
                                </div>
                              </motion.button>
                            ))}
                          </div>
                        </div>

                        {/* Basic Fields */}
                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Adresse email
                          </label>
                          <GlowInput
                            type="email"
                            placeholder="votre@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            isDark={isDark}
                            className="w-full"
                          />
                        </div>

                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Mot de passe
                          </label>
                          <div className="relative">
                            <GlowInput
                              type={showPassword ? 'text' : 'password'}
                              placeholder="••••••••"
                              value={formData.password}
                              onChange={(e) => handleInputChange('password', e.target.value)}
                              isDark={isDark}
                              className="w-full pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'} hover:opacity-70 transition-opacity`}
                            >
                              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Confirmer le mot de passe
                          </label>
                          <div className="relative">
                            <GlowInput
                              type={showConfirmPassword ? 'text' : 'password'}
                              placeholder="••••••••"
                              value={formData.confirmPassword}
                              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                              isDark={isDark}
                              className="w-full pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'} hover:opacity-70 transition-opacity`}
                            >
                              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* Personal Info */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                              Prénom
                            </label>
                            <GlowInput
                              type="text"
                              placeholder="Prénom"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange('firstName', e.target.value)}
                              isDark={isDark}
                              className="w-full"
                            />
                          </div>
                          <div>
                            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                              Nom
                            </label>
                            <GlowInput
                              type="text"
                              placeholder="Nom"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange('lastName', e.target.value)}
                              isDark={isDark}
                              className="w-full"
                            />
                          </div>
                        </div>

                        <div>
                          <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                            Téléphone
                          </label>
                          <div className="relative">
                            <Phone className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'}`} size={16} />
                            <GlowInput
                              type="tel"
                              placeholder="+33 6 12 34 56 78"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              isDark={isDark}
                              className="w-full pl-10"
                            />
                          </div>
                        </div>

                        {/* Champs supplémentaires pour les organisateurs */}
                        {accountType === 'organizer' && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4 mt-6"
                          >
                            <div className={`flex items-center gap-2 mb-4 ${isDark ? 'text-yellow-300' : 'text-yellow-600'}`}>
                              <Building size={16} />
                              <span className="text-sm font-medium">Informations professionnelles</span>
                            </div>

                            <div>
                              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                                Nom de l&apos;entreprise
                              </label>
                              <GlowInput
                                placeholder="Nom de l&apos;entreprise"
                                value={formData.companyName}
                                onChange={(e) => handleInputChange('companyName', e.target.value)}
                                className="w-full"
                                isDark={isDark}
                              />
                            </div>

                            <div>
                              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                                SIRET
                              </label>
                              <GlowInput
                                type="text"
                                placeholder="123 456 789 00012"
                                value={formData.siret}
                                onChange={(e) => handleInputChange('siret', e.target.value)}
                                isDark={isDark}
                                className="w-full"
                              />
                            </div>

                            <div>
                              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                                Adresse
                              </label>
                              <div className="relative">
                                <MapPin className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'}`} size={16} />
                                <GlowInput
                                  type="text"
                                  placeholder="Adresse complète de l'entreprise"
                                  value={formData.address}
                                  onChange={(e) => handleInputChange('address', e.target.value)}
                                  isDark={isDark}
                                  className="w-full pl-10"
                                />
                              </div>
                            </div>

                            <div>
                              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                                Site web (optionnel)
                              </label>
                              <div className="relative">
                                <Globe className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-violet-300' : 'text-violet-600'}`} size={16} />
                                <GlowInput
                                  type="url"
                                  placeholder="https://votre-site.com"
                                  value={formData.website}
                                  onChange={(e) => handleInputChange('website', e.target.value)}
                                  isDark={isDark}
                                  className="w-full pl-10"
                                />
                              </div>
                            </div>

                            <div>
                              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-violet-200' : 'text-violet-700'}`}>
                                Description de l&apos;activité
                              </label>
                              <textarea
                                placeholder="Décrivez brièvement votre activité..."
                                value={formData.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                rows={3}
                                className={`
                                  w-full px-4 py-3 rounded-lg border transition-all duration-200 resize-none
                                  ${isDark 
                                    ? 'bg-slate-900/50 border-violet-400/20 text-violet-100 placeholder-violet-300/50 focus:border-violet-400/60 focus:shadow-[0_0_10px_rgba(139,92,246,0.3)]' 
                                    : 'bg-white/50 border-violet-200/40 text-violet-900 placeholder-violet-600/50 focus:border-violet-400/60 focus:shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                                  }
                                  backdrop-blur-sm
                                `}
                              />
                            </div>
                          </motion.div>
                        )}
                      </>
                    )}

                    {/* Submit Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="pt-4"
                    >
                      <Button 
                        type="submit"
                        disabled={isLoading}
                        className={`
                          w-full py-3 text-white font-medium rounded-xl
                          bg-gradient-to-r from-violet-500 to-purple-600 
                          hover:from-violet-600 hover:to-purple-700
                          shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50
                          border border-violet-400/30
                          transition-all duration-200
                          disabled:opacity-50 disabled:cursor-not-allowed
                        `}
                      >
                        {isLoading 
                          ? 'Connexion en cours...' 
                          : activeTab === 'login' 
                            ? 'Se connecter' 
                            : 'Créer mon compte'
                        }
                      </Button>
                    </motion.div>

                    {/* Link to switch */}
                    <div className="text-center pt-4">
                      <button
                        type="button"
                        onClick={() => setActiveTab(activeTab === 'login' ? 'signup' : 'login')}
                        className={`
                          text-sm transition-colors duration-200
                          ${isDark 
                            ? 'text-violet-300 hover:text-violet-200' 
                            : 'text-violet-600 hover:text-violet-800'
                          }
                        `}
                      >
                        {activeTab === 'login' 
                          ? "Pas encore de compte ? S'inscrire" 
                          : "Déjà un compte ? Se connecter"
                        }
                      </button>
                    </div>
                  </motion.form>
                </div>
              </Card>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
