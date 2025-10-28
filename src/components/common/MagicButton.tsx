/*
 * @Descripttion: 
 * @version: 1.0.0
 * @Author: liujx@imyfone.cn
 * @Date: 2025-10-27 11:36:42
 * @LastEditors: liujx@imyfone.cn
 * @LastEditTime: 2025-10-27 17:12:33
 */
import React from 'react';
import { Button, ButtonProps } from '../ui/button';
import { cn } from '@/lib/utils';

interface MagicButtonProps extends ButtonProps {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  glowEffect?: boolean;
}

const MagicButton: React.FC<MagicButtonProps> = ({ 
  children, 
  variant = 'magic',
  glowEffect = true,
  className,
  ...props 
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'neon':
        return 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 neon-glow';
      case 'rainbow':
        return 'bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 animate-rainbow';
      default:
        return 'anime-button';
    }
  };

  return (
    <Button
      className={cn(
        getVariantClasses(),
        glowEffect && 'animate-pulse-glow',
        'relative overflow-hidden transition-all duration-300 transform hover:scale-105',
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'magic' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-white rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-white rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </>
      )}
    </Button>
  );
};

export default MagicButton;