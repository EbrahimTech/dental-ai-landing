import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

export function Button({ 
  children, 
  className = '', 
  variant = 'primary',
  size = 'md',
  asChild = false,
  ...props 
}: ButtonProps) {
  const baseClasses = 'font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center';
  
  const variantClasses = {
    primary: 'bg-brand-primary text-white hover:bg-brand-primaryHover shadow-sm hover:shadow-md',
    secondary: 'bg-surface-soft text-text-base hover:bg-border-soft',
    outline: 'border border-border-soft text-text-base hover:bg-surface-soft hover:border-brand-primary'
  };
  
  const sizeClasses = {
    sm: 'h-9 px-4 text-sm rounded-xl',
    md: 'h-11 px-5 text-base rounded-2xl',
    lg: 'h-12 px-6 text-lg rounded-2xl'
  };
  
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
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
