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