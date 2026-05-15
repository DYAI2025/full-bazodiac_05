import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function CosmicBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -0.5 to 0.5
      setMousePos({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-bg-deep transition-colors duration-500">
      {/* cosmos-bg from CSS */}
      <div 
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: 'radial-gradient(circle at 50% 30%, var(--theme-cosmos-1) 0%, transparent 60%), radial-gradient(circle at 80% 80%, var(--theme-cosmos-2) 0%, transparent 50%)'
        }}
      />

      {/* Nebula from CSS, slightly interactive */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[80px] mix-blend-screen opacity-20 pointer-events-none"
        animate={{
          x: mousePos.x * 100 - 300 + window.innerWidth / 2,
          y: mousePos.y * 100 - 100,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 200 }}
        style={{
          background: 'radial-gradient(circle, var(--theme-nebula) 0%, transparent 70%)'
        }}
      />

      {/* Orbital Lines from CSS */}
      <div className="absolute top-[-100px] left-[112px] w-[800px] h-[800px] border border-accent-gold/10 rounded-full" />
      <div className="absolute top-[-300px] left-[-88px] w-[1200px] h-[1200px] border border-accent-gold/10 rounded-full" />
    </div>
  );
}
