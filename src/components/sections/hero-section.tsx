"use client"

import { motion } from "framer-motion"
import { ArrowRight, Crown, Star, Zap, Users } from "lucide-react"
import Image from 'next/image'
import Link from 'next/link'
import { useAppContext } from '@/lib/context/app-context'

const floatingElements = [
  { icon: Crown, color: "text-accent-gold", delay: 0 },
  { icon: Star, color: "text-accent-violet", delay: 0.5 },
  { icon: Zap, color: "text-blue-400", delay: 1 },
]

export function HeroSection() {
  const { isDark } = useAppContext();

  return (
    <section className={`
      relative min-h-screen flex items-center justify-center overflow-hidden
      ${isDark 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
        : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100'
      }
    `} style={{paddingTop: 'calc(2rem - 110px)'}}>
      
      {/* Background Elements - Mode sombre uniquement */}
      {isDark && (
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      )}
      
      {/* Liquid Glass Background - Mode clair */}
      {!isDark && (
        <>
          {/* Liquid glass orbs - repositionnées pour éviter le texte */}
          <motion.div
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -50, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-96 h-96 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 197, 253, 0.2))',
              backdropFilter: 'blur(40px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 60, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.25), rgba(134, 239, 172, 0.2))',
              backdropFilter: 'blur(30px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, 60, 0], 
              y: [0, -80, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-20 w-64 h-64 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(196, 181, 253, 0.2))',
              backdropFilter: 'blur(35px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          {/* Particules supplémentaires écartées du centre */}
          <motion.div
            animate={{ 
              x: [0, 50, 0], 
              y: [0, -30, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-1/4 w-32 h-32 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.25), rgba(251, 207, 232, 0.15))',
              backdropFilter: 'blur(25px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -40, 0], 
              y: [0, 40, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-20 w-48 h-48 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(254, 240, 138, 0.15))',
              backdropFilter: 'blur(20px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Floating Elements - Mode sombre uniquement */}
      {isDark && floatingElements.map((element, index) => {
        const Icon = element.icon
        return (
          <motion.div
            key={index}
            className={`absolute ${element.color} opacity-20`}
            initial={{ y: 0, rotate: 0 }}
            animate={{ 
              y: [-20, 20, -20],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 6,
              delay: element.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${20 + index * 30}%`,
              top: `${30 + index * 20}%`
            }}
          >
            <Icon className="w-16 h-16" />
          </motion.div>
        )
      })}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo VipSy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-4 flex justify-center"
          >
            <Image
              src={isDark ? "/Logo-VipSy-Jaune-512-new.png" : "/Logo-VipSy-Violet-512.png"}
              alt="VipSy Logo"
              width={256}
              height={256}
              className="drop-shadow-lg"
            />
          </motion.div>
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4"
          >
            <div className={`
              inline-flex items-center px-6 py-2 rounded-full text-lg font-semibold
              ${isDark 
                ? 'bg-gradient-to-r from-yellow-400/20 to-orange-500/20 border border-yellow-400/30 text-yellow-300'
                : 'text-blue-600 border border-blue-200/50'
              }
              backdrop-blur-sm
            `}
            style={{
              background: !isDark ? 'rgba(255, 255, 255, 0.25)' : undefined,
              backdropFilter: !isDark ? 'blur(4px)' : undefined,
              boxShadow: !isDark ? 'inset 1px 1px 0 rgba(255, 255, 255, 0.75), inset 0 0 5px rgba(255, 255, 255, 0.75)' : undefined
            }}>
              🏆 Plateforme Premium d&apos;Événements Sportifs
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`
              text-5xl md:text-7xl font-bold font-display mb-4 text-shadow
              ${isDark 
                ? 'text-white'
                : 'text-gray-800'
              }
            `}
          >
            Expériences{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-gold via-yellow-400 to-accent-gold'
                : 'from-blue-600 via-blue-500 to-cyan-500'
              }
            `}>
              VIP
            </span>
            <br />
            Événements{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-violet via-purple-400 to-accent-violet'
                : 'from-purple-600 via-violet-500 to-indigo-500'
              }
            `}>
              Sportifs
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`
              text-xl md:text-2xl mb-6 max-w-2xl mx-auto leading-relaxed
              ${isDark ? 'text-white/80' : 'text-gray-600'}
            `}
          >
            Découvrez l&apos;excellence avec nos packages VIP exclusifs pour les plus grands événements sportifs. Hospitalité premium, accès privilégié, expériences inoubliables.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <Link href="/marketplace">
              <button className={`
                px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 group
                ${isDark
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500 shadow-lg shadow-violet-500/25 hover:scale-105'
                  : 'text-white shadow-lg transform hover:scale-105'
                }
              `}
              style={{
                background: !isDark ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : undefined,
                backdropFilter: !isDark ? 'blur(4px)' : undefined,
                boxShadow: !isDark ? '0 8px 32px rgba(59, 130, 246, 0.3), inset 1px 1px 0 rgba(255, 255, 255, 0.2)' : undefined
              }}>
                Découvrir les Événements
                <ArrowRight className="ml-2 w-5 h-5 inline group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/marketplace">
              <button className={`
                px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 group border-2
                ${isDark
                  ? 'border-yellow-400/50 text-yellow-300 hover:bg-yellow-400/10 backdrop-blur-sm hover:scale-105'
                  : 'border-blue-200/50 text-blue-600 hover:bg-blue-50/50 transform hover:scale-105'
                }
              `}
              style={{
                background: !isDark ? 'rgba(255, 255, 255, 0.25)' : undefined,
                backdropFilter: !isDark ? 'blur(4px)' : undefined,
                boxShadow: !isDark ? 'inset 1px 1px 0 rgba(255, 255, 255, 0.75)' : undefined
              }}
              onMouseEnter={(e) => {
                if (!isDark) {
                  e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                } else {
                  e.currentTarget.style.background = 'rgba(168, 85, 247, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isDark) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                } else {
                  e.currentTarget.style.background = 'transparent';
                }
              }}>
                Voir les Places VIP
                <Users className="ml-2 w-5 h-5 inline" />
              </button>
            </Link>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { number: "500+", label: "Événements VIP", icon: Crown },
              { number: "50K+", label: "Clients Satisfaits", icon: Star },
              { number: "100+", label: "Partenaires Premium", icon: Zap },
            ].map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className={`
                    p-6 text-center rounded-2xl transition-all duration-300 hover:scale-105
                    ${isDark
                      ? 'bg-white/5 border border-white/10 backdrop-blur-sm'
                      : 'border border-blue-100/50'
                    }
                  `}
                  style={{
                    background: !isDark ? 'rgba(255, 255, 255, 0.25)' : undefined,
                    backdropFilter: !isDark ? 'blur(4px)' : undefined,
                    boxShadow: !isDark ? 'inset 1px 1px 0 rgba(255, 255, 255, 0.75), 0 8px 32px rgba(59, 130, 246, 0.1)' : undefined
                  }}
                >
                  <Icon className={`
                    w-8 h-8 mx-auto mb-3
                    ${isDark ? 'text-accent-gold' : 'text-blue-500'}
                  `} />
                  <div className={`
                    text-3xl font-bold mb-1
                    ${isDark ? 'text-white' : 'text-gray-800'}
                  `}>
                    {stat.number}
                  </div>
                  <div className={`
                    text-sm
                    ${isDark ? 'text-white/60' : 'text-gray-600'}
                  `}>
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`
            w-6 h-10 border-2 rounded-full flex justify-center
            ${isDark ? 'border-white/30' : 'border-blue-300/50'}
          `}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`
              w-1 h-3 rounded-full mt-2
              ${isDark ? 'bg-white/60' : 'bg-blue-400/70'}
            `}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}