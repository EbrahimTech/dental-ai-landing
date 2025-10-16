import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'glass' | 'gradient' | 'elevated';
  glow?: boolean;
}

export function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md',
  variant = 'default',
  glow = false
}: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  };
  
  const variantClasses = {
    default: 'bg-white/90 border border-border-soft/50 shadow-card backdrop-blur-sm',
    glass: 'glass border border-white/20 shadow-glass',
    gradient: 'bg-gradient-to-br from-white/90 to-surface-soft/50 border border-brand-primary/20 shadow-card',
    elevated: 'bg-white border border-border-soft shadow-card-strong'
  };
  
  const hoverClasses = hover 
    ? 'hover:shadow-card-strong hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500' 
    : '';
  
  const glowClasses = glow ? 'shadow-glow hover:shadow-glow-accent' : '';
  
  return (
    <div 
      className={`
        rounded-3xl 
        ${variantClasses[variant]}
        ${paddingClasses[padding]} 
        ${hoverClasses} 
        ${glowClasses}
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}
