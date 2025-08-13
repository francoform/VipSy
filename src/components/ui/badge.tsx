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
        "glass-white": "border-white/30 bg-white/20 text-white backdrop-blur-sm",
        // Ajouter dans les variantes du badgeVariants
        "glass-purple": "bg-purple-500/20 backdrop-blur-lg border-purple-400/30 text-purple-100 shadow-lg",
        "glass-blue": "border-blue-400/30 bg-blue-400/20 text-blue-400 backdrop-blur-sm",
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