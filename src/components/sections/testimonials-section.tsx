"use client"

import { motion } from "framer-motion"
import { Star, Quote, TrendingUp, Users, Award, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from 'next/image'
import { useAppContext } from '@/lib/context/app-context'

const testimonials = [
  {
    name: "Marie Dubois",
    role: "Directrice Marketing",
    company: "Luxury Events",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23e5e7eb'/%3E%3Ctext x='40' y='45' text-anchor='middle' dy='.3em' fill='%236b7280' font-family='Arial, sans-serif' font-size='12'%3EUser%3C/text%3E%3C/svg%3E",
    rating: 5,
    text: "VipSy a transformé notre façon d'organiser les événements VIP. La plateforme est intuitive et le service client exceptionnel. Nos clients sont ravis de l'expérience premium offerte."
  },
  {
    name: "Thomas Martin",
    role: "Entrepreneur",
    company: "Tech Innovators",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23e5e7eb'/%3E%3Ctext x='40' y='45' text-anchor='middle' dy='.3em' fill='%236b7280' font-family='Arial, sans-serif' font-size='12'%3EUser%3C/text%3E%3C/svg%3E",
    rating: 5,
    text: "J'ai utilisé VipSy pour organiser un événement corporate au Stade de France. L'expérience était parfaite, de la réservation à l'événement. Je recommande vivement !"
  },
  {
    name: "Sophie Laurent",
    role: "Event Manager",
    company: "Premium Sports",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23e5e7eb'/%3E%3Ctext x='40' y='45' text-anchor='middle' dy='.3em' fill='%236b7280' font-family='Arial, sans-serif' font-size='12'%3EUser%3C/text%3E%3C/svg%3E",
    rating: 5,
    text: "La qualité des services VIP proposés par VipSy est incomparable. Nos clients corporate sont toujours impressionnés par le niveau de service et l'attention aux détails."
  },
  {
    name: "Alexandre Petit",
    role: "Directeur Commercial",
    company: "Elite Business",
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Ccircle cx='40' cy='40' r='40' fill='%23e5e7eb'/%3E%3Ctext x='40' y='45' text-anchor='middle' dy='.3em' fill='%236b7280' font-family='Arial, sans-serif' font-size='12'%3EUser%3C/text%3E%3C/svg%3E",
    rating: 5,
    text: "VipSy nous a permis d'accéder à des événements exclusifs que nous n'aurions jamais pu organiser autrement. La plateforme est un véritable game-changer pour les expériences premium."
  }
]

const stats = [
  {
    icon: TrendingUp,
    value: "98%",
    label: "Satisfaction Client",
    color: "text-green-400"
  },
  {
    icon: Users,
    value: "50K+",
    label: "Clients Actifs",
    color: "text-blue-400"
  },
  {
    icon: Award,
    value: "500+",
    label: "Événements Premium",
    color: "text-accent-gold"
  },
  {
    icon: Globe,
    value: "25+",
    label: "Pays Couverts",
    color: "text-accent-violet"
  }
]

export function TestimonialsSection() {
  const { isDark } = useAppContext();

  return (
    <section className={`
      py-24 relative overflow-hidden
      ${isDark 
        ? '' 
        : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-100'
      }
    `}>
      {/* Liquid Glass Background - Mode clair avec effet aurore */}
      {!isDark && (
        <>
          {/* Aurore principale */}
          <motion.div
            animate={{ 
              x: [0, 60, 0], 
              y: [0, -80, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-10 w-64 h-64 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.25), rgba(196, 181, 253, 0.15))',
              backdropFilter: 'blur(80px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          {/* Vagues d'aurore */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                x: [0, Math.sin(i * 60) * 40, 0], 
                y: [0, Math.cos(i * 60) * 20, 0],
                scale: [0.7, 1.3, 0.7],
                rotate: [0, 360, 0]
              }}
              transition={{ 
                duration: 20 + i * 3, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 1
              }}
              className="absolute w-32 h-8 rounded-full"
              style={{
                left: `${15 + i * 12}%`,
                top: `${20 + i * 8}%`,
                background: `linear-gradient(90deg, rgba(${147 + i * 15}, ${51 + i * 20}, 234, 0.2), rgba(196, 181, 253, 0.1))`,
                backdropFilter: 'blur(50px)',
                filter: 'saturate(120%) brightness(1.15)',
                transform: `rotate(${i * 30}deg)`
              }}
            />
          ))}
          
          {/* Aurore secondaire */}
          <motion.div
            animate={{ 
              x: [0, -50, 0], 
              y: [0, 70, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-10 w-72 h-72 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 197, 253, 0.2))',
              backdropFilter: 'blur(90px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      {/* Liquid Glass Background - Mode sombre avec effet plasma simplifié */}
      {isDark && (
        <>
          {/* Plasma principal */}
          <motion.div
            animate={{ 
              x: [0, 60, 0], 
              y: [0, -80, 0],
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-10 w-80 h-80 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(196, 181, 253, 0.05))',
              backdropFilter: 'blur(100px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
          
          {/* Plasma secondaire - sans les barres qui bougent */}
          <motion.div
            animate={{ 
              x: [0, -50, 0], 
              y: [0, 70, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-10 w-72 h-72 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.08), rgba(253, 224, 71, 0.04))',
              backdropFilter: 'blur(110px)',
              filter: 'saturate(120%) brightness(1.15)'
            }}
          />
        </>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge 
            variant={isDark ? "glass-violet" : "glass-violet"} 
            className="mb-4"
          >
            💬 Témoignages Clients
          </Badge>
          <h2 className={`
            text-4xl md:text-6xl font-bold font-display mb-6
            ${isDark ? 'text-white' : 'text-slate-800'}
          `}>
            Ce Que Disent Nos{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-gold to-yellow-400' 
                : 'from-purple-600 to-pink-500'
              }
            `}>
              Clients
            </span>
          </h2>
          <p className={`
            text-xl max-w-3xl mx-auto
            ${isDark ? 'text-white/70' : 'text-slate-600'}
          `}>
            Découvrez pourquoi plus de 50 000 clients font confiance à VipSy pour leurs expériences sportives premium.
          </p>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card 
                key={index} 
                variant={isDark ? "glass" : "glass-light"} 
                className={`
                  text-center p-6
                  ${!isDark ? 'bg-white/30 backdrop-blur-lg border-purple-200/50' : ''}
                `}
                style={!isDark ? {
                  backdropFilter: 'blur(20px)',
                  background: 'rgba(255, 255, 255, 0.25)'
                } : {}}
              >
                <Icon className={`
                  w-8 h-8 mx-auto mb-3
                  ${isDark ? stat.color : 'text-slate-700'}
                `} />
                <div className={`
                  text-3xl font-bold mb-1
                  ${isDark ? 'text-white' : 'text-slate-800'}
                `}>
                  {stat.value}
                </div>
                <div className={`
                  text-sm
                  ${isDark ? 'text-white/60' : 'text-slate-600'}
                `}>
                  {stat.label}
                </div>
              </Card>
            )
          })}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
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
                  p-6 h-full
                  ${!isDark ? 'bg-white/30 backdrop-blur-lg border-purple-200/50' : ''}
                `}
                style={!isDark ? {
                  backdropFilter: 'blur(20px)',
                  background: 'rgba(255, 255, 255, 0.25)'
                } : {}}
              >
                <CardContent className="p-0">
                  {/* Quote Icon */}
                  <Quote className={`
                    w-8 h-8 mb-4
                    ${isDark ? 'text-accent-gold' : 'text-purple-600'}
                  `} />
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className={`
                    leading-relaxed mb-6 italic
                    ${isDark ? 'text-white/80' : 'text-slate-700'}
                  `}>
                    {testimonial.text}
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className={`
                        font-semibold
                        ${isDark ? 'text-white' : 'text-slate-800'}
                      `}>
                        {testimonial.name}
                      </div>
                      <div className={`
                        text-sm
                        ${isDark ? 'text-white/60' : 'text-slate-600'}
                      `}>
                        {testimonial.role}
                      </div>
                      <div className={`
                        text-sm
                        ${isDark ? 'text-accent-gold' : 'text-purple-600'}
                      `}>
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}