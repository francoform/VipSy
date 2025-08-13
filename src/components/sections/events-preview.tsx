"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users, ArrowRight, Star } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"
import Link from 'next/link'
import Image from 'next/image'
import { useAppContext } from '@/lib/context/app-context'

const events = [
  {
    id: 1,
    title: "PSG vs Real Madrid",
    subtitle: "Ligue des Champions - Finale",
    date: "15 Mai 2024",
    location: "Parc des Princes, Paris",
    image: "/events-img/psg.jpg",
    category: "Football",
    packages: [
      {
        name: "VIP Premium",
        price: 2500,
        features: ["Loge privée", "Repas gastronomique", "Rencontre joueurs"]
      },
      {
        name: "Gold Experience",
        price: 1800,
        features: ["Tribunes premium", "Cocktail VIP", "Parking inclus"]
      }
    ],
    rating: 4.9,
    attendees: 156
  },
  {
    id: 2,
    title: "Roland Garros",
    subtitle: "Finale Messieurs",
    date: "9 Juin 2024",
    location: "Court Philippe-Chatrier, Paris",
    image: "/events-img/Roland-Garros.jpg",
    category: "Tennis",
    packages: [
      {
        name: "Court Central VIP",
        price: 3200,
        features: ["Places centrales", "Déjeuner premium", "Accès club"]
      },
      {
        name: "Premium Experience",
        price: 2100,
        features: ["Tribunes couvertes", "Buffet inclus", "Programme officiel"]
      }
    ],
    rating: 4.8,
    attendees: 89
  },
  {
    id: 3,
    title: "F1 Monaco Grand Prix",
    subtitle: "Course Principale",
    date: "26 Mai 2024",
    location: "Circuit de Monaco",
    image: "/events-img/F1-Monaco.jpg",
    category: "Formule 1",
    packages: [
      {
        name: "Yacht Experience",
        price: 8500,
        features: ["Vue sur le port", "Champagne premium", "Transfert hélicoptère"]
      },
      {
        name: "Paddock Club",
        price: 4200,
        features: ["Accès paddock", "Repas chef étoilé", "Rencontre pilotes"]
      }
    ],
    rating: 5.0,
    attendees: 234
  }
]

export function EventsPreview() {
  const { isDark } = useAppContext();

  return (
    <section className={`
      py-24 relative overflow-hidden
      ${isDark 
        ? '' 
        : 'bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100'
      }
    `}>
      {/* Pas de particules en mode dark - supprimées comme demandé */}
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge 
            variant={isDark ? "glass-gold" : "glass-blue"} 
            className="mb-4"
          >
            🎯 Événements à la Une
          </Badge>
          <h2 className={`
            text-4xl md:text-6xl font-bold font-display mb-6
            ${isDark ? 'text-white' : 'text-slate-800'}
          `}>
            Événements{" "}
            <span className={`
              bg-gradient-to-r bg-clip-text text-transparent
              ${isDark 
                ? 'from-accent-violet to-purple-400' 
                : 'from-indigo-600 to-purple-500'
              }
            `}>
              Exclusifs
            </span>
          </h2>
          <p className={`
            text-xl max-w-3xl mx-auto
            ${isDark ? 'text-white/70' : 'text-slate-600'}
          `}>
            Découvrez nos événements sportifs d&apos;exception
          </p>
        </div>

        {/* Events Grid avec nouvelles images */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card 
                variant={isDark ? "glass" : "glass-light"} 
                className={`
                  overflow-hidden h-full hover:scale-105 transition-all duration-300
                  ${!isDark ? 'bg-white/30 backdrop-blur-lg border-blue-200/50' : ''}
                `}
                style={!isDark ? {
                  backdropFilter: 'blur(20px)',
                  background: 'rgba(255, 255, 255, 0.25)'
                } : {}}
              >
                {/* Image avec hauteur augmentée et centrage amélioré */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                    style={{ objectPosition: 'center center' }}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="vip" className="text-xs">
                      {event.category}
                    </Badge>
                  </div>
                  <div className={`
                    absolute top-4 right-4 flex items-center gap-1 rounded-full px-2 py-1
                    ${isDark ? 'bg-black/50' : 'bg-white/50 backdrop-blur-sm'}
                  `}>
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span className={`
                      text-xs
                      ${isDark ? 'text-white' : 'text-slate-700'}
                    `}>{event.rating}</span>
                  </div>
                </div>

                {/* Header */}
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={`
                        text-xl font-bold mb-1
                        ${isDark ? 'text-white' : 'text-slate-800'}
                      `}>
                        {event.title}
                      </h3>
                      <p className={`
                        text-sm font-medium
                        ${isDark ? 'text-accent-gold' : 'text-blue-600'}
                      `}>
                        {event.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <div className={`
                    flex items-center gap-4 text-sm mt-3
                    ${isDark ? 'text-white/60' : 'text-slate-500'}
                  `}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {event.location.split(',')[0]}
                    </div>
                  </div>
                </CardHeader>

                {/* Packages avec background amélioré */}
                <CardContent className="pt-0">
                  <div className="space-y-3 mb-4">
                    {event.packages.map((pkg, pkgIndex) => (
                      <div 
                        key={pkgIndex} 
                        className={`
                          rounded-lg p-4 border transition-all duration-300
                          ${isDark 
                            ? 'bg-white/5 border-white/10' 
                            : 'bg-gradient-to-br from-blue-50/80 to-cyan-50/60 backdrop-blur-sm border-blue-200/30 shadow-sm'
                          }
                        `}
                        style={!isDark ? {
                          backdropFilter: 'blur(10px)',
                          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(6, 182, 212, 0.05))'
                        } : {}}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h4 className={`
                            font-semibold text-sm
                            ${isDark ? 'text-white' : 'text-slate-800'}
                          `}>
                            {pkg.name}
                          </h4>
                          <span className={`
                            font-bold text-lg
                            ${isDark ? 'text-accent-gold' : 'text-blue-600'}
                          `}>
                            {formatPrice(pkg.price)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {pkg.features.slice(0, 2).map((feature, featureIndex) => (
                            <Badge 
                              key={featureIndex} 
                              variant={isDark ? "glass-white" : "glass-blue"} 
                              className="text-xs"
                            >
                              {feature}
                            </Badge>
                          ))}
                          {pkg.features.length > 2 && (
                            <Badge 
                              variant={isDark ? "glass-white" : "glass-blue"} 
                              className="text-xs"
                            >
                              +{pkg.features.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className={`
                      flex items-center gap-1 text-sm
                      ${isDark ? 'text-white/60' : 'text-slate-500'}
                    `}>
                      <Users className="w-4 h-4" />
                      {event.attendees} participants
                    </div>
                  </div>

                  <Link href={`/events/${event.id}`}>
                    <Button 
                      className={`
                        w-full group transition-all duration-300
                        ${isDark 
                          ? 'bg-gradient-to-r from-accent-violet to-purple-600 text-white hover:from-purple-600 hover:to-accent-violet border-0' 
                          : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-cyan-500 hover:to-blue-600 border-0 shadow-lg hover:shadow-xl'
                        }
                      `}
                    >
                      Voir les Détails
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA avec bouton harmonisé avec cta-section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/marketplace">
            <Button 
              size="xl" 
              className={`
                group transition-all duration-300 hover:scale-105
                ${isDark 
                  ? 'bg-gradient-to-r from-accent-gold to-yellow-400 text-black hover:from-yellow-400 hover:to-accent-gold border-0 shadow-lg shadow-accent-gold/25' 
                  : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-cyan-500 hover:to-blue-600 border-0 shadow-lg hover:shadow-xl shadow-blue-500/25'
                }
              `}
            >
              Voir Tous les Événements
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}