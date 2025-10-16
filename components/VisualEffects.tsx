'use client';

import React, { useEffect, useState } from 'react';

interface ParticleProps {
  count?: number;
  color?: string;
  size?: number;
  speed?: number;
  className?: string;
}

export function FloatingParticles({ 
  count = 20, 
  color = 'brand-primary', 
  size = 4, 
  speed = 3,
  className = '' 
}: ParticleProps) {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    delay: number;
    duration: number;
  }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4
    }));
    setParticles(newParticles);
  }, [count]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute w-${size} h-${size} bg-${color}/20 rounded-full animate-float`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  );
}

interface GradientOrbProps {
  size?: number;
  color?: 'primary' | 'accent' | 'green' | 'blue';
  intensity?: number;
  className?: string;
}

export function GradientOrb({ 
  size = 200, 
  color = 'primary', 
  intensity = 0.3,
  className = '' 
}: GradientOrbProps) {
  const colorClasses = {
    primary: 'from-brand-primary/20 to-brand-accent/20',
    accent: 'from-brand-accent/20 to-dental-blue/20',
    green: 'from-dental-green/20 to-brand-primary/20',
    blue: 'from-dental-blue/20 to-brand-accent/20'
  };

  return (
    <div
      className={`absolute rounded-full blur-3xl animate-float ${colorClasses[color]} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        opacity: intensity
      }}
    />
  );
}

interface ScrollProgressProps {
  className?: string;
}

export function ScrollProgress({ className = '' }: ScrollProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 h-1 bg-surface-soft z-50 ${className}`}>
      <div
        className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}

interface ParallaxElementProps {
  children: React.ReactNode;
  speed?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export function ParallaxElement({ 
  children, 
  speed = 0.5, 
  direction = 'up',
  className = '' 
}: ParallaxElementProps) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setOffset(scrollTop * speed);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  const transformMap = {
    up: `translateY(${offset}px)`,
    down: `translateY(${-offset}px)`,
    left: `translateX(${offset}px)`,
    right: `translateX(${-offset}px)`
  };

  return (
    <div
      className={`transform transition-transform duration-75 ${className}`}
      style={{ transform: transformMap[direction] }}
    >
      {children}
    </div>
  );
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  className?: string;
}

export function RevealOnScroll({ 
  children, 
  direction = 'up', 
  delay = 0,
  className = '' 
}: RevealOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setTimeout(() => {
            setIsVisible(true);
            setHasAnimated(true);
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`reveal-${delay}`);
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [delay, hasAnimated]);

  const animationClasses = {
    up: isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8',
    down: isVisible ? 'animate-fade-in-down' : 'opacity-0 -translate-y-8',
    left: isVisible ? 'animate-fade-in-left' : 'opacity-0 -translate-x-8',
    right: isVisible ? 'animate-fade-in-right' : 'opacity-0 translate-x-8'
  };

  return (
    <div
      id={`reveal-${delay}`}
      className={`transition-all duration-700 ${animationClasses[direction]} ${className}`}
    >
      {children}
    </div>
  );
}
