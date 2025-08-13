
### 1. Composants UI de Base (Obligatoires)
D'abord, vous devez créer/adapter ces composants UI car toutes les sections en dépendent :
button.tsx:
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // Variantes VIP Premium
        vip: "bg-gradient-to-r from-accent-gold via-yellow-400 to-accent-gold text-black font-bold shadow-vip hover:shadow-xl transform hover:scale-105 transition-all duration-300",
        premium: "bg-gradient-to-r from-accent-violet via-purple-500 to-accent-violet text-white font-bold shadow-premium hover:shadow-xl transform hover:scale-105 transition-all duration-300",
        glass: "bg-white/10 backdrop-blur-glass border border-white/20 text-white hover:bg-white/20 shadow-glass transition-all duration-300",
        "glass-gold": "bg-gradient-to-r from-accent-gold/20 to-yellow-400/20 backdrop-blur-glass border border-accent-gold/30 text-accent-gold hover:bg-accent-gold/30 shadow-vip transition-all duration-300",
        "glass-violet": "bg-gradient-to-r from-accent-violet/20 to-purple-500/20 backdrop-blur-glass border border-accent-violet/30 text-accent-violet hover:bg-accent-violet/30 shadow-premium transition-all duration-300"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        xl: "h-14 rounded-lg px-12 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }


card.tsx:
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      variant: {
        default: "border bg-card",
        glass: "bg-white/10 backdrop-blur-glass border-white/20 shadow-glass",
        "glass-gold": "bg-gradient-to-br from-accent-gold/10 to-yellow-400/10 backdrop-blur-glass border-accent-gold/30 shadow-vip",
        "glass-violet": "bg-gradient-to-br from-accent-violet/10 to-purple-500/10 backdrop-blur-glass border-accent-violet/30 shadow-premium",
        vip: "bg-gradient-to-br from-accent-gold/20 to-yellow-400/20 border-accent-gold/40 shadow-vip",
        premium: "bg-gradient-to-br from-accent-violet/20 to-purple-500/20 border-accent-violet/40 shadow-premium",
        elevated: "shadow-lg hover:shadow-xl transition-shadow duration-300",
        interactive: "hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-[1.02]"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, className }))}
      {...props}
    />
  )
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, cardVariants }

badge.tsx:
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        // Variantes VIP
        vip: "border-transparent bg-gradient-to-r from-accent-gold to-yellow-400 text-black font-bold shadow-sm animate-pulse",
        premium: "border-transparent bg-gradient-to-r from-accent-violet to-purple-500 text-white font-bold shadow-sm",
        platinum: "border-transparent bg-gradient-to-r from-accent-platinum to-gray-300 text-gray-800 font-bold shadow-sm",
        "glass-gold": "border-accent-gold/30 bg-accent-gold/20 text-accent-gold backdrop-blur-sm",
        "glass-violet": "border-accent-violet/30 bg-accent-violet/20 text-accent-violet backdrop-blur-sm",
        "glass-white": "border-white/30 bg-white/20 text-white backdrop-blur-sm"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }


### 2. Configuration Tailwind (Essentiel)
Ajouter à votre tailwind.config.js :
// Ajouter ces couleurs dans votre theme.extend.colors :
accent: {
  gold: '#ffd700',
  platinum: '#e5e4e2', 
  violet: '#8b5cf6'
},

// Ajouter ces effets dans votre theme.extend :
backdropBlur: {
  'glass': '16px'
},
boxShadow: {
  'glass': '0 8px 32px rgba(31, 38, 135, 0.37)',
  'vip': '0 20px 40px rgba(255, 215, 0, 0.3)',
  'premium': '0 20px 40px rgba(139, 92, 246, 0.3)'
}

### 3. Styles CSS (Important)
Ajouter à votre CSS global :
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');

@layer components {
  .glass {
    @apply bg-white/10 backdrop-blur-glass border border-white/20;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);
  }
  
  .vip-gradient {
    @apply bg-gradient-to-r from-accent-gold via-yellow-400 to-accent-gold;
  }
  
  .premium-gradient {
    @apply bg-gradient-to-r from-accent-violet via-purple-500 to-accent-violet;
  }
}

@layer utilities {
  .text-shadow {
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }
}

4. Utilitaires (Nécessaire):
utils.ts:
// Ajouter ces fonctions à votre utils existant :
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

### 5. Sections à Copier (Le Contenu Principal) , 🚀 Section Hero
hero-section.tsx:
"use client"

import { motion } from "framer-motion"
import { ArrowRight, Crown, Star, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import Link from 'next/link'

const floatingElements = [
  { icon: Crown, color: "text-accent-gold", delay: 0 },
  { icon: Star, color: "text-accent-violet", delay: 0.5 },
  { icon: Zap, color: "text-blue-400", delay: 1 },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Floating Elements */}
      {floatingElements.map((element, index) => {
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
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <Badge variant="glass-gold" className="text-lg px-6 py-2">
              🏆 Plateforme Premium d'Événements Sportifs
            </Badge>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold font-display text-white mb-6 text-shadow"
          >
            Expériences{" "}
            <span className="bg-gradient-to-r from-accent-gold via-yellow-400 to-accent-gold bg-clip-text text-transparent">
              VIP
            </span>
            <br />
            Événements{" "}
            <span className="bg-gradient-to-r from-accent-violet via-purple-400 to-accent-violet bg-clip-text text-transparent">
              Sportifs
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Découvrez l'excellence avec nos packages VIP exclusifs pour les plus grands événements sportifs. Hospitalité premium, accès privilégié, expériences inoubliables.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link href="/marketplace">
              <Button size="xl" variant="vip" className="group">
                Découvrir les Événements
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button size="xl" variant="glass" className="group">
                Voir les Places VIP
                <Users className="mr-2 w-5 h-5" />
              </Button>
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
                <Card key={index} variant="glass" className="p-6 text-center">
                  <Icon className="w-8 h-8 text-accent-gold mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-sm">
                    {stat.label}
                  </div>
                </Card>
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
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}


⭐ Section Features 
features-section.tsx:
"use client"

import { motion } from "framer-motion"
import { Crown, Shield, Clock, Users, Star, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    icon: Crown,
    title: "Expériences VIP Exclusives",
    description: "Accès privilégié aux loges premium, hospitalité de luxe et services personnalisés pour une expérience inoubliable.",
    color: "text-accent-gold",
    gradient: "from-accent-gold/20 to-yellow-400/20"
  },
  {
    icon: Shield,
    title: "Réservation Sécurisée",
    description: "Paiements cryptés, garantie de remboursement et support client 24/7 pour votre tranquillité d'esprit.",
    color: "text-blue-400",
    gradient: "from-blue-400/20 to-cyan-400/20"
  },
  {
    icon: Clock,
    title: "Réservation Instantanée",
    description: "Système de réservation en temps réel avec confirmation immédiate et gestion flexible de vos billets.",
    color: "text-green-400",
    gradient: "from-green-400/20 to-emerald-400/20"
  },
  {
    icon: Users,
    title: "Gestion Multi-Vendeurs",
    description: "Plateforme unifiée connectant les meilleurs organisateurs et clubs sportifs pour une offre diversifiée.",
    color: "text-accent-violet",
    gradient: "from-accent-violet/20 to-purple-400/20"
  },
  {
    icon: Star,
    title: "Expériences Premium",
    description: "Rencontres avec les joueurs, visites des vestiaires, et accès aux zones exclusives normalement interdites.",
    color: "text-pink-400",
    gradient: "from-pink-400/20 to-rose-400/20"
  },
  {
    icon: Zap,
    title: "Communication Directe",
    description: "Chat intégré avec les organisateurs, notifications en temps réel et assistance personnalisée.",
    color: "text-orange-400",
    gradient: "from-orange-400/20 to-amber-400/20"
  }
]

export function FeaturesSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="glass-violet" className="mb-4">
            ✨ Fonctionnalités Premium
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Pourquoi Choisir{" "}
            <span className="bg-gradient-to-r from-accent-gold to-yellow-400 bg-clip-text text-transparent">
              VipSy
            </span>
            ?
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Une plateforme révolutionnaire qui transforme votre façon de vivre les événements sportifs avec des services premium et une technologie de pointe.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  variant="glass" 
                  className={`h-full hover:scale-105 transition-all duration-300 bg-gradient-to-br ${feature.gradient} border-white/10`}
                >
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                    <CardTitle className="text-white text-xl font-bold">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/70 leading-relaxed">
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

🎪 Section Events Preview
events-preview.tsx:
"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatPrice } from "@/lib/utils"
import Link from 'next/link'

const featuredEvents = [
  {
    id: 1,
    title: "PSG vs Real Madrid - Ligue des Champions",
    venue: "Parc des Princes, Paris",
    date: "2024-03-15",
    time: "21:00",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop",
    sport: "Football",
    packages: [
      { name: "Loge Présidentielle", price: 2500, available: 4 },
      { name: "Hospitalité Premium", price: 850, available: 12 },
      { name: "Accès VIP", price: 450, available: 24 }
    ],
    featured: true
  },
  {
    id: 2,
    title: "Roland Garros - Finale Hommes",
    venue: "Court Philippe-Chatrier, Paris",
    date: "2024-06-09",
    time: "15:00",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=600&fit=crop",
    sport: "Tennis",
    packages: [
      { name: "Loge Centrale", price: 3200, available: 2 },
      { name: "Club des Présidents", price: 1200, available: 8 },
      { name: "Terrasse VIP", price: 680, available: 16 }
    ],
    featured: true
  },
  {
    id: 3,
    title: "Formula 1 - Grand Prix de Monaco",
    venue: "Circuit de Monaco",
    date: "2024-05-26",
    time: "15:00",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    sport: "Formule 1",
    packages: [
      { name: "Yacht Club", price: 8500, available: 1 },
      { name: "Paddock Club", price: 4200, available: 6 },
      { name: "Terrasse Panoramique", price: 1800, available: 10 }
    ],
    featured: true
  }
]

export function EventsPreview() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="glass-gold" className="mb-4">
            🎯 Événements à la Une
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Événements{" "}
            <span className="bg-gradient-to-r from-accent-violet to-purple-400 bg-clip-text text-transparent">
              Exclusifs
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            Découvrez notre sélection d'événements sportifs premium avec des expériences VIP inoubliables.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {featuredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="h-full flex"
            >
              <Card variant="glass" className="overflow-hidden hover:scale-105 transition-all duration-300 w-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden flex-shrink-0">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge 
                    variant="vip" 
                    className="absolute top-4 right-4"
                  >
                    {event.sport}
                  </Badge>
                </div>

                <CardHeader className="flex-shrink-0">
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                    {event.title}
                  </h3>
                  <div className="space-y-2 text-white/70">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm line-clamp-1">{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">
                        {new Date(event.date).toLocaleDateString('fr-FR')} à {event.time}
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col">
                  {/* Espace flexible qui s'agrandit */}
                  <div className="flex-1"></div>
                  
                  {/* Packages - Collés au bouton */}
                  <div className="space-y-3">
                    {event.packages.slice(0, 2).map((pkg, pkgIndex) => (
                      <div key={pkgIndex} className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium text-sm line-clamp-1">{pkg.name}</div>
                          <div className="flex items-center gap-1 text-white/60 text-xs">
                            <Users className="w-3 h-3 flex-shrink-0" />
                            <span>{pkg.available} places disponibles</span>
                          </div>
                        </div>
                        <div className="text-accent-gold font-bold ml-2 flex-shrink-0">
                          {formatPrice(pkg.price)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Button - Directement collé aux prix */}
                  <Link href="/marketplace" className="block mt-4">
                    <Button variant="glass-gold" className="w-full group">
                      Voir les Packages
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/marketplace">
            <Button variant="premium" size="xl" className="group">
              Voir Tous les Événements
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

💬 Section Testimonials
testimonials-section.tsx:
"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const testimonials = [
  {
    name: "Marie Dubois",
    role: "Directrice Marketing",
    company: "TechCorp",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "Une expérience absolument magique ! L'accès VIP au match PSG-Barcelone était parfaitement organisé. Le service était impeccable et l'hospitalité digne des plus grands événements."
  },
  {
    name: "Thomas Martin",
    role: "CEO",
    company: "InnovTech",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "VipSy a transformé notre façon de vivre les événements sportifs. La loge présidentielle à Roland Garros était un rêve devenu réalité. Service client exceptionnel !"
  },
  {
    name: "Sophie Laurent",
    role: "Avocate",
    company: "Cabinet Laurent & Associés",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "La plateforme est intuitive et les packages VIP sont d'une qualité exceptionnelle. J'ai pu impressionner mes clients lors du Grand Prix de Monaco. Je recommande vivement !"
  },
  {
    name: "Alexandre Petit",
    role: "Entrepreneur",
    company: "StartupLab",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
    text: "Des expériences uniques et un service personnalisé. L'équipe VipSy comprend vraiment ce que signifie l'excellence. Chaque détail est pensé pour créer des souvenirs inoubliables."
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-gold/20 to-accent-violet/20" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="glass-white" className="mb-4">
            💬 Témoignages Clients
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Ce Que Disent Nos{" "}
            <span className="bg-gradient-to-r from-accent-gold to-yellow-400 bg-clip-text text-transparent">
              Clients VIP
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Découvrez pourquoi plus de 50,000 clients nous font confiance pour leurs expériences sportives premium.
          </p>
        </div>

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
              <Card variant="glass" className="h-full p-6">
                <CardContent className="p-0">
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-accent-gold mb-4" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent-gold text-accent-gold" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-white/80 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-accent-gold/30"
                    />
                    <div>
                      <div className="text-white font-semibold">
                        {testimonial.name}
                      </div>
                      <div className="text-white/60 text-sm">
                        {testimonial.role} • {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          {[
            { number: "98%", label: "Satisfaction Client" },
            { number: "50K+", label: "Clients Satisfaits" },
            { number: "4.9/5", label: "Note Moyenne" }
          ].map((stat, index) => (
            <div key={index} className="">
              <div className="text-4xl md:text-5xl font-bold text-accent-gold mb-2">
                {stat.number}
              </div>
              <div className="text-white/70">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

🎯 Section CTA
cta-section.tsx:
"use client"

import { motion } from "framer-motion"
import { ArrowRight, Crown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-violet/20 via-accent-gold/20 to-accent-violet/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-transparent" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              y: [-20, 20, -20],
              x: [-10, 10, -10]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`
            }}
          >
            <Sparkles className="w-6 h-6 text-accent-gold" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative">
        <Card variant="glass" className="max-w-4xl mx-auto p-8 md:p-12 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <Badge variant="vip" className="text-lg px-6 py-2">
              <Crown className="w-4 h-4 mr-2" />
              Rejoignez l'Élite VIP
            </Badge>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold font-display text-white mb-6"
          >
            Prêt pour Votre Prochaine{" "}
            <span className="bg-gradient-to-r from-accent-gold via-yellow-400 to-accent-gold bg-clip-text text-transparent">
              Expérience VIP
            </span>
            ?
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Rejoignez des milliers de passionnés qui ont déjà découvert l'excellence avec VipSy. Votre prochaine aventure sportive premium vous attend.
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
          >
            {[
              "Accès Exclusif aux Événements Premium",
              "Service Client Dédié 24/7",
              "Garantie Satisfaction 100%"
            ].map((benefit, index) => (
              <div key={index} className="flex items-center justify-center gap-2 text-white/80">
                <div className="w-2 h-2 bg-accent-gold rounded-full" />
                <span className="text-sm md:text-base">{benefit}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/marketplace">
              <Button size="xl" variant="vip" className="group">
                Commencer Maintenant
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button variant="glass" size="xl">
                Explorer les Événements
              </Button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
            className="mt-8 pt-8 border-t border-white/10"
          >
            <p className="text-white/60 text-sm mb-4">
              Rejoint par plus de 50,000 passionnés de sport
            </p>
            <div className="flex justify-center items-center gap-8 opacity-60">
              <div className="text-white/40 text-xs">🔒 Paiements Sécurisés</div>
              <div className="text-white/40 text-xs">⭐ Note 4.9/5</div>
              <div className="text-white/40 text-xs">🏆 Certifié Premium</div>
            </div>
          </motion.div>
        </Card>
      </div>
    </section>
  )
}

6. Intégration dans Votre Page
page.tsx:
import { HeroSection } from '@/components/sections/hero-section'
import { FeaturesSection } from '@/components/sections/features-section'
import { EventsPreview } from '@/components/sections/events-preview'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { CTASection } from '@/components/sections/cta-section'

export default function HomePage() {
  return (
    <>
      {/* Votre navigation existante */}
      <main>
        <HeroSection />
        <FeaturesSection />
        <EventsPreview />
        <TestimonialsSection />
        <CTASection />
      </main>
      {/* Votre footer existant */}
    </>
  )
}

## 🎨 Personnalisation Facile
### Contenu à Adapter :
- Hero : Titre, sous-titre, boutons CTA
- Features : Les 6 fonctionnalités selon votre produit
- Events : Vos événements/produits avec images
- Testimonials : Vos vrais témoignages clients
- CTA : Message final et boutons d'action
### Couleurs à Adapter :
- Remplacer accent-gold par votre couleur principale
- Remplacer accent-violet par votre couleur secondaire
- Garder les effets glass qui sont universels
## 📦 Dépendances Nécessaires
Moi j'utilise yarn, noublies pas donc change la commande suivante si necessaire car elle est en npm:
npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge
