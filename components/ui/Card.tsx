import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ 
  children, 
  className = '', 
  hover = false,
  padding = 'md'
}: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };
  
  const hoverClasses = hover 
    ? 'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300' 
    : '';
  
  return (
    <div 
      className={`
        rounded-2xl border border-border-soft bg-surface-DEFAULT shadow-card 
        ${paddingClasses[padding]} 
        ${hoverClasses} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}
