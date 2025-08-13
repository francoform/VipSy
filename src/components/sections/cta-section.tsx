"use client"

import { motion } from "framer-motion"
import { ArrowRight, Crown, Star, Zap, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import Link from 'next/link'
import { useAppContext } from '@/lib/context/app-context'

const benefits = [
  "Accès exclusif aux événements premium",
  "Service client dédié 24/7",
  "Garantie satisfaction ou remboursé",
  "Expériences personnalisées sur mesure",
  "Réseau de partenaires premium mondial",
  "Technologies de pointe pour vos réservations"
]

const floatingIcons = [
  { icon: Crown, color: "text-accent-gold", size: "w-8 h-8", delay: 0 },
  { icon: Star, color: "text-accent-violet", size: "w-6 h-6", delay: 0.5 },
  { icon: Zap, color: "text-blue-400", size: "w-10 h-10", delay: 1 },
]

export function CTASection() {
  const { isDark } = useAppContext();

  return (
    <section className={`
      py-24 relative overflow-hidden
      ${isDark 
        ? '' 
        : 'bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100'
      }
    `}>
      {/* Background Effects */}
      <div className={`
        absolute inset-0
        ${isDark 
          ? 'bg-gradient-to-br from-slate-900 via-purple-900/50 to-slate-900' 
          : ''
        }
      `} />
      
      {/* Liquid Glass Background - Mode clair */}
      {!isDark && (
        <>
          <motion.div
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -60, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(165, 180, 252, 0.2))',
              backdropFilter: 'blur(40px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 50, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.25), rgba(251, 207, 232, 0.15))',
              backdropFilter: 'blur(35px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, 70, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(134, 239, 172, 0.15))',
              backdropFilter: 'blur(30px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode sombre (remplace les icônes flottantes) */}
      {isDark && (
        <>
          <motion.div
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -60, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(196, 181, 253, 0.05))',
              backdropFilter: 'blur(40px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 50, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.08), rgba(253, 224, 71, 0.04))',
              backdropFilter: 'blur(35px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          <motion.div
            animate={{ 
              x: [0, 70, 0], 
              y: [0, -40, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.06), rgba(147, 197, 253, 0.03))',
              backdropFilter: 'blur(30px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode clair avec effet galaxie */}
      {!isDark && (
        <>
          {/* Centre galactique */}
          <motion.div
            animate={{ 
              x: [0, 100, 0], 
              y: [0, -60, 0],
              scale: [1, 1.3, 1],
              rotate: [0, 360, 0]
            }}
            transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-10 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(165, 180, 252, 0.2))',
              backdropFilter: 'blur(100px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          {/* Bras spiraux */}
          {[...Array(16)].map((_, i) => {
            const angle = (i * 22.5) * Math.PI / 180;
            const radius = 150 + i * 10;
            return (
              <motion.div
                key={i}
                animate={{ 
                  x: [0, Math.cos(angle) * 20, 0], 
                  y: [0, Math.sin(angle) * 20, 0],
                  scale: [0.5, 1.5, 0.5],
                  rotate: [0, 360, 0]
                }}
                transition={{ 
                  duration: 30 + i, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.5
                }}
                className="absolute w-8 h-8 rounded-full"
                style={{
                  left: `${50 + Math.cos(angle) * (radius / 10)}%`,
                  top: `${50 + Math.sin(angle) * (radius / 10)}%`,
                  background: `radial-gradient(circle, rgba(${99 + i * 5}, ${102 + i * 3}, 241, 0.4), rgba(165, 180, 252, 0.1))`,
                  backdropFilter: 'blur(40px)',
                  filter: 'saturate(130%) brightness(1.2)'
                }}
              />
            );
          })}
          
          {/* Galaxie satellite */}
          <motion.div
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 50, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.25), rgba(251, 207, 232, 0.15))',
              backdropFilter: 'blur(120px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode sombre avec effet trou noir */}
      {isDark && (
        <>
          {/* Trou noir central */}
          <motion.div
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, 360, 0]
            }}
            transition={{ duration: 50, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0, 0, 0, 0.8), rgba(139, 92, 246, 0.2))',
              backdropFilter: 'blur(60px)',
              filter: 'saturate(120%) brightness(0.8)'
            }}
          />
          
          {/* Disque d'accrétion */}
          {[...Array(20)].map((_, i) => {
            const angle = (i * 18) * Math.PI / 180;
            const radius = 80 + i * 15;
            return (
              <motion.div
                key={i}
                animate={{ 
                  x: [Math.cos(angle) * radius, Math.cos(angle + 0.1) * radius, Math.cos(angle) * radius], 
                  y: [Math.sin(angle) * radius, Math.sin(angle + 0.1) * radius, Math.sin(angle) * radius],
                  scale: [0.3, 1.2, 0.3],
                  rotate: [0, 360, 0]
                }}
                transition={{ 
                  duration: 15 + i * 0.5, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.2
                }}
                className="absolute w-6 h-6 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                  background: `radial-gradient(circle, rgba(${251 - i * 5}, ${191 - i * 3}, 36, 0.6), rgba(139, 92, 246, 0.2))`,
                  backdropFilter: 'blur(30px)',
                  filter: 'saturate(150%) brightness(1.4)',
                  transformOrigin: 'center'
                }}
              />
            );
          })}
          
          {/* Jets de matière */}
          <motion.div
            animate={{ 
              x: [0, -80, 0], 
              y: [0, 50, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.08), rgba(253, 224, 71, 0.04))',
              backdropFilter: 'blur(140px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Floating Background Icons - Mode sombre uniquement */}
      {isDark && floatingIcons.map((item, index) => {
        const Icon = item.icon
        return (
          <motion.div
            key={index}
            className={`absolute ${item.color} opacity-10`}
            initial={{ y: 0, rotate: 0, scale: 1 }}
            animate={{ 
              y: [-30, 30, -30],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 8,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              left: `${15 + index * 35}%`,
              top: `${20 + index * 25}%`
            }}
          >
            <Icon className={item.size} />
          </motion.div>
        )
      })}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Badge 
              variant={isDark ? "vip" : "glass-white"} 
              className="text-lg px-6 py-2" 
            > 
              Rejoignez l&apos;élite des événements
            </Badge>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className={`
              text-4xl md:text-6xl font-bold font-display mb-6
              ${isDark ? 'text-white text-shadow' : 'text-slate-800'}
            `}
          >
            Prêt à Vivre des{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-gold via-yellow-400 to-accent-gold' 
                : 'from-blue-600 via-cyan-500 to-blue-600'
              }
            `}>
              Transformez votre passion sportive en expériences d&apos;exception
            </span>
            <br />
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-violet via-purple-400 to-accent-violet' 
                : 'from-purple-600 via-pink-500 to-purple-600'
              }
            `}>
              Inoubliables
            </span>
            ?
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className={`
              text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed
              ${isDark ? 'text-white/80' : 'text-slate-700'}
            `}
          >
            Rejoignez plus de 50 000 passionnés de sport qui font confiance à VipSy pour leurs expériences premium. Votre prochaine aventure sportive exceptionnelle vous attend.
          </motion.p>

          {/* Benefits Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <Card 
              variant={isDark ? "glass" : "default"} 
              className={` 
                p-8 mb-8 
                ${!isDark ? 'bg-white/30 backdrop-blur-lg border-indigo-200/50' : ''} 
              `}
              style={!isDark ? {
                backdropFilter: 'blur(20px)',
                background: 'rgba(255, 255, 255, 0.25)'
              } : {}}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3 text-left"
                  >
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                      ${isDark 
                        ? 'bg-gradient-to-r from-accent-gold to-yellow-400' 
                        : 'bg-gradient-to-r from-blue-500 to-cyan-400'
                      }
                    `}>
                      <Check className={`
                        w-3 h-3
                        ${isDark ? 'text-black' : 'text-white'}
                      `} />
                    </div>
                    <span className={`
                      ${isDark ? 'text-white/90' : 'text-slate-700'}
                    `}>{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <Link href="/marketplace">
              <Button size="xl" variant="vip" className="group">
                Découvrir les Événements
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                size="xl" 
                className={`
                  group transition-all duration-300 hover:scale-105
                  ${isDark 
                    ? 'bg-gradient-to-r from-accent-gold to-yellow-400 hover:from-yellow-400 hover:to-accent-gold border-0' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-500 text-white hover:from-pink-500 hover:to-purple-600 border-0 shadow-lg hover:shadow-xl'
                  }
                `}
              >
                Demander un Devis Personnalisé
                <Crown className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            viewport={{ once: true }}
            className={`
              flex flex-col sm:flex-row items-center justify-center gap-6 text-sm
              ${isDark ? 'text-white/60' : 'text-slate-600'}
            `}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Paiements 100% sécurisés</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Support client 24/7</span>
            </div>
            <div className={`flex items-center gap-2`}>
              <div className={`
                w-2 h-2 rounded-full
                ${isDark ? 'bg-accent-gold' : 'bg-purple-400'}
              `}></div>
              <span>Garantie satisfaction</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}