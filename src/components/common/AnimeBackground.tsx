import React, { useEffect, useState } from 'react';

interface AnimeBackgroundProps {
  children: React.ReactNode;
  variant?: 'starry' | 'sakura' | 'magic' | 'particles';
  className?: string;
}

const AnimeBackground: React.FC<AnimeBackgroundProps> = ({ 
  children, 
  variant = 'starry',
  className = '' 
}) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);
  const [sakuraPetals, setSakuraPetals] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    if (variant === 'particles') {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 6
      }));
      setParticles(newParticles);
    }

    if (variant === 'sakura') {
      const newPetals = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 8
      }));
      setSakuraPetals(newPetals);
    }
  }, [variant]);

  const renderStarryBackground = () => (
    <div className="starry-bg absolute inset-0 pointer-events-none" />
  );

  const renderSakuraBackground = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sakuraPetals.map((petal) => (
        <div
          key={petal.id}
          className="sakura-petal"
          style={{
            left: `${petal.x}%`,
            animationDelay: `${petal.delay}s`
          }}
        />
      ))}
    </div>
  );

  const renderMagicBackground = () => (
    <div className="absolute inset-0 pointer-events-none">
      <div className="magic-circle-container">
        <div className="magic-circle-outer">
          <div className="magic-circle-inner">
            <div className="magic-circle-core" />
          </div>
        </div>
      </div>
      {/* 魔法粒子 */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="magic-sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
          }}
        />
      ))}
    </div>
  );

  const renderParticlesBackground = () => (
    <div className="magic-particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}
    </div>
  );

  return (
    <div className={`relative ${className}`}>
      {variant === 'starry' && renderStarryBackground()}
      {variant === 'sakura' && renderSakuraBackground()}
      {variant === 'magic' && renderMagicBackground()}
      {variant === 'particles' && renderParticlesBackground()}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AnimeBackground;