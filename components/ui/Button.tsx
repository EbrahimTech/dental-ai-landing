import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  asChild?: boolean;
  glow?: boolean;
}

export function Button({ 
  children, 
  className = '', 
  variant = 'primary',
  size = 'md',
  asChild = false,
  glow = false,
  ...props 
}: ButtonProps) {
  const baseClasses = 'group relative font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center overflow-hidden';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-brand-primary to-brand-accent text-white hover:from-brand-primaryHover hover:to-brand-accentHover shadow-lg hover:shadow-xl hover:-translate-y-0.5',
    secondary: 'bg-gradient-to-r from-surface-soft to-white text-text-base hover:from-brand-primary/5 hover:to-brand-accent/5 border border-border-soft hover:border-brand-primary/30 shadow-sm hover:shadow-md',
    outline: 'border-2 border-brand-primary/30 text-brand-primary hover:bg-brand-primary hover:text-white hover:border-brand-primary shadow-sm hover:shadow-md backdrop-blur-sm',
    ghost: 'text-text-base hover:bg-brand-primary/10 hover:text-brand-primary',
    gradient: 'bg-gradient-to-r from-brand-primary via-brand-accent to-dental-green text-white hover:shadow-glow hover:-translate-y-1'
  };
  
  const sizeClasses = {
    sm: 'h-9 px-4 text-sm rounded-xl',
    md: 'h-11 px-6 text-base rounded-2xl',
    lg: 'h-12 px-8 text-lg rounded-2xl',
    xl: 'h-14 px-10 text-xl rounded-3xl'
  };
  
  const glowClasses = glow ? 'shadow-glow hover:shadow-glow-accent' : '';
  
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${glowClasses} ${className}`;
  
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${buttonClasses} ${children.props.className || ''}`,
      ...props
    });
  }
  
  return (
    <button 
      {...props} 
      className={buttonClasses}
    >
      {children}
    </button>
  );
}
