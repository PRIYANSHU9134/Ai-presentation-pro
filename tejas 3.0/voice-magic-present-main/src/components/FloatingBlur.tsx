import { useEffect, useState } from 'react';

interface FloatingBlurProps {
  color?: 'purple' | 'pink' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FloatingBlur = ({ color = 'purple', size = 'md', className = '' }: FloatingBlurProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setPosition({
      x: Math.random() * 100,
      y: Math.random() * 100,
    });
  }, []);

  const colorClasses = {
    purple: 'bg-primary',
    pink: 'bg-accent',
    blue: 'bg-blue-500',
  };

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64',
  };

  return (
    <div
      className={`floating-blur ${colorClasses[color]} ${sizeClasses[size]} animate-float animate-glow ${className}`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        animationDelay: `${Math.random() * 3}s`,
      }}
    />
  );
};