'use client';

import { useAppContext } from '@/lib/context/app-context';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "strong" | "subtle";
}

export const GlassCard = ({ children, className = "", variant = "default", ...props }: GlassCardProps) => {
  const { isDark } = useAppContext();
  
  const variants: Record<string, string> = {
    default: isDark 
      ? "backdrop-blur-xl bg-violet-950/20 border border-violet-400/20 shadow-glass" 
      : "backdrop-blur-xl bg-card/80 border border-border shadow-glass-light",
    strong: isDark 
      ? "backdrop-blur-2xl bg-violet-950/30 border border-violet-400/30 shadow-glass" 
      : "backdrop-blur-2xl bg-card/90 border border-border shadow-glass-light",
    subtle: isDark 
      ? "backdrop-blur-lg bg-violet-950/10 border border-violet-400/10 shadow-glass" 
      : "backdrop-blur-lg bg-card/60 border border-border/50 shadow-glass-light"
  };

  return (
    <div 
      className={`${variants[variant]} rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};