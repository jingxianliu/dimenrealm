import React, { useEffect, useState } from 'react';
import { Heart, Star, Sparkles, Zap } from 'lucide-react';

interface FloatingElement {
  id: number;
  icon: React.ReactNode;
  x: number;
  y: number;
  delay: number;
  duration: number;
  color: string;
}

const FloatingElements: React.FC = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  const icons = [
    <Heart className="w-4 h-4" />,
    <Star className="w-4 h-4" />,
    <Sparkles className="w-4 h-4" />,
    <Zap className="w-4 h-4" />
  ];

  const colors = [
    'text-pink-400',
    'text-purple-400',
    'text-blue-400',
    'text-orange-400',
    'text-cyan-400'
  ];

  useEffect(() => {
    const newElements = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      icon: icons[Math.floor(Math.random() * icons.length)],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className={`absolute floating-element ${element.color} opacity-60`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            animation: `float ${element.duration}s ease-in-out infinite`,
            animationDelay: `${element.delay}s`
          }}
        >
          {element.icon}
        </div>
      ))}
    </div>
  );
};
export default FloatingElements;
