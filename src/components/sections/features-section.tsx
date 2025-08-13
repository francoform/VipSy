"use client"

import { motion } from "framer-motion"
import { Crown, Shield, Clock, Users, Star, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAppContext } from '@/lib/context/app-context'

const features = [
  {
    icon: Crown,
    title: "Expériences VIP Exclusives",
    description: "Accès privilégié aux loges premium, hospitalité de luxe et services personnalisés pour une expérience inoubliable.",
    color: "text-accent-gold",
    gradient: "from-accent-gold/20 to-yellow-400/20",
    lightGradient: "from-blue-500/20 to-cyan-400/20"
  },
  {
    icon: Shield,
    title: "Réservation Sécurisée",
    description: "Paiements cryptés, garantie de remboursement et support client 24/7 pour votre tranquillité d'esprit.",
    color: "text-blue-400",
    gradient: "from-blue-400/20 to-cyan-400/20",
    lightGradient: "from-emerald-500/20 to-teal-400/20"
  },
  {
    icon: Clock,
    title: "Réservation Instantanée",
    description: "Système de réservation en temps réel avec confirmation immédiate et gestion flexible de vos billets.",
    color: "text-green-400",
    gradient: "from-green-400/20 to-emerald-400/20",
    lightGradient: "from-purple-500/20 to-violet-400/20"
  },
  {
    icon: Users,
    title: "Gestion Multi-Vendeurs",
    description: "Plateforme unifiée connectant les meilleurs organisateurs et clubs sportifs pour une offre diversifiée.",
    color: "text-accent-violet",
    gradient: "from-accent-violet/20 to-purple-400/20",
    lightGradient: "from-pink-500/20 to-rose-400/20"
  },
  {
    icon: Star,
    title: "Expériences Premium",
    description: "Rencontres avec les joueurs, visites des vestiaires, et accès aux zones exclusives normalement interdites.",
    color: "text-pink-400",
    gradient: "from-pink-400/20 to-rose-400/20",
    lightGradient: "from-indigo-500/20 to-blue-400/20"
  },
  {
    icon: Zap,
    title: "Communication Directe",
    description: "Chat intégré avec les organisateurs, notifications en temps réel et assistance personnalisée.",
    color: "text-orange-400",
    gradient: "from-orange-400/20 to-amber-400/20",
    lightGradient: "from-cyan-500/20 to-blue-400/20"
  }
]

export function FeaturesSection() {
  const { isDark } = useAppContext();

  return (
    <section className={`
      py-24 relative overflow-hidden
      ${isDark 
        ? '' 
        : 'bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100'
      }
    `}>
      {/* Liquid Glass Background - Mode clair */}
      {!isDark && (
        <>
          <motion.div
            animate={{ 
              x: [0, 80, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-20 w-72 h-72 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(147, 197, 253, 0.15))',
              backdropFilter: 'blur(40px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -60, 0], 
              y: [0, 50, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 right-20 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(196, 181, 253, 0.15))',
              backdropFilter: 'blur(35px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, 40, 0], 
              y: [0, -60, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(134, 239, 172, 0.15))',
              backdropFilter: 'blur(30px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode sombre */}
      {isDark && (
        <>
          <motion.div
            animate={{ 
              x: [0, 80, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-20 w-72 h-72 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(196, 181, 253, 0.08))',
              backdropFilter: 'blur(40px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -60, 0], 
              y: [0, 50, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 right-20 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(253, 224, 71, 0.06))',
              backdropFilter: 'blur(35px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, 40, 0], 
              y: [0, -60, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 197, 253, 0.05))',
              backdropFilter: 'blur(30px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode clair avec effet constellation */}
      {!isDark && (
        <>
          {/* Grande particule principale */}
          <motion.div
            animate={{ 
              x: [0, 80, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-20 w-72 h-72 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(147, 197, 253, 0.15))',
              backdropFilter: 'blur(60px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          {/* Particules satellites petites */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                x: [0, Math.sin(i) * 30, 0], 
                y: [0, Math.cos(i) * 30, 0],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 15 + i * 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 0.5
              }}
              className="absolute w-16 h-16 rounded-full"
              style={{
                left: `${20 + i * 8}%`,
                top: `${15 + i * 10}%`,
                background: `linear-gradient(135deg, rgba(${100 + i * 20}, ${150 + i * 10}, 246, 0.15), rgba(147, 197, 253, 0.08))`,
                backdropFilter: 'blur(40px)',
                filter: 'saturate(120%) brightness(1.15)'
              }}
            />
          ))}
          
          {/* Particule secondaire */}
          <motion.div
            animate={{ 
              x: [0, -60, 0], 
              y: [0, 50, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 right-20 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(196, 181, 253, 0.15))',
              backdropFilter: 'blur(70px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode sombre avec effet nébuleuse amélioré */}
      {isDark && (
        <>
          {/* Particules jaunes dispersées au lieu d'une ligne */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                opacity: [0.3, 1, 0.3],
                scale: [0.5, 1.5, 0.5],
                x: [0, Math.sin(i * 45) * 20, 0],
                y: [0, Math.cos(i * 45) * 20, 0]
              }}
              transition={{ 
                duration: 4 + i * 0.8, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 0.5
              }}
              className="absolute w-6 h-6 rounded-full"
              style={{
                left: `${15 + (i % 3) * 25 + Math.sin(i) * 10}%`,
                top: `${20 + Math.floor(i / 3) * 20 + Math.cos(i) * 10}%`,
                background: 'radial-gradient(circle, rgba(251, 191, 36, 0.9), rgba(253, 224, 71, 0.4))',
                backdropFilter: 'blur(20px)',
                filter: 'saturate(150%) brightness(1.4)'
              }}
            />
          ))}
          
          {/* Nébuleuse secondaire - sans les grosses particules */}
          <motion.div
            animate={{ 
              x: [0, -60, 0], 
              y: [0, 50, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 right-20 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.12), rgba(253, 224, 71, 0.06))',
              backdropFilter: 'blur(90px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge 
            variant={isDark ? "glass-violet" : "glass-blue"} 
            className="mb-4"
          >
            ✨ Fonctionnalités Premium
          </Badge>
          <h2 className={`
            text-4xl md:text-6xl font-bold font-display mb-6
            ${isDark ? 'text-white' : 'text-slate-800'}
          `}>
            Pourquoi Choisir{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-gold to-yellow-400' 
                : 'from-blue-600 to-cyan-500'
              }
            `}>
              VipSy
            </span>
            ?
          </h2>
          <p className={`
            text-xl max-w-3xl mx-auto
            ${isDark ? 'text-white/70' : 'text-slate-600'}
          `}>
            Une plateforme révolutionnaire qui transforme votre façon de vivre les événements sportifs avec des services premium et une technologie de pointe.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const gradientClass = isDark ? feature.gradient : feature.lightGradient
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  variant={isDark ? "glass" : "glass-light"} 
                  className={`
                    h-full hover:scale-105 transition-all duration-300 
                    bg-gradient-to-br ${gradientClass}
                    ${isDark 
                      ? 'border-white/10' 
                      : 'border-blue-200/50 bg-white/40 backdrop-blur-lg'
                    }
                  `}
                  style={!isDark ? {
                    backdropFilter: 'blur(20px)',
                    background: 'rgba(255, 255, 255, 0.25)'
                  } : {}}
                >
                  <CardHeader>
                    <div className={`
                      w-12 h-12 rounded-lg flex items-center justify-center mb-4
                      bg-gradient-to-r ${gradientClass}
                      ${!isDark ? 'backdrop-blur-sm bg-white/30' : ''}
                    `}>
                      <Icon className={`
                        w-6 h-6 
                        ${isDark ? feature.color : 'text-slate-700'}
                      `} />
                    </div>
                    <CardTitle className={`
                      text-xl font-bold
                      ${isDark ? 'text-white' : 'text-slate-800'}
                    `}>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className={`
                      leading-relaxed
                      ${isDark ? 'text-white/70' : 'text-slate-600'}
                    `}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}