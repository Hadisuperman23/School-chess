'use client';

import React, { useEffect, useState } from 'react';
import { MoveClassification } from '@/lib/chessUtils';

interface AnimationProps {
  lastMove: { from: string; to: string } | null;
  classification: MoveClassification | null;
  side: 'white' | 'black';
  active: boolean;
  movingPiece?: string; // e.g. 'wR', 'bK'
  isCapture?: boolean;
}

export default function JjkAnimationOverlay({ 
  lastMove, 
  classification, 
  side, 
  active, 
  movingPiece, 
  isCapture 
}: AnimationProps) {
  const [showDomain, setShowDomain] = useState(false);

  useEffect(() => {
    if (active && classification === 'Brilliant') {
      setShowDomain(true);
      const timer = setTimeout(() => setShowDomain(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [active, classification]);

  if (!active || !lastMove) return null;

  const renderCaptureEffect = () => {
    if (!isCapture || !movingPiece) return null;

    switch (movingPiece) {
      case 'wR': // Yuji
        return <div className="w-full h-full animate-black-flash bg-black border-4 border-red-600 rounded-lg shadow-[0_0_20px_#f00]" />;
      case 'wK': // Gojo
        return <div className="w-full h-full animate-hollow-purple rounded-full" />;
      case 'wN': // Nue
        return <div className="w-full h-full animate-lightning" />;
      case 'wB': // Mahoraga
        return <div className="w-full h-full animate-smash bg-white/80" />;
      case 'bR': // Kenjaku
        return <div className="w-full h-full animate-gravity rounded-full bg-black shadow-[0_0_30px_rgba(0,0,0,1)]" />;
      case 'bN': // Divine Dog
        return <div className="w-full h-full animate-claws flex items-center justify-center text-red-900 font-bold text-4xl">❌</div>;
      case 'bK': // Sukuna
        return (
          <div className="w-full h-full relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-red-600 animate-cleave origin-left" />
            <div className="absolute top-1/2 left-0 right-0 h-2 bg-red-800 animate-cleave origin-left delay-75" style={{ transform: 'rotate(45deg)' }} />
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-red-900 animate-cleave origin-left delay-150" style={{ transform: 'rotate(-45deg)' }} />
          </div>
        );
      default:
        return side === 'white' ? (
          <div className="w-full h-full rounded-full animate-blue-impact bg-cyan-400" />
        ) : (
          <div className="w-full h-full relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-red-600 animate-cleave origin-left" />
          </div>
        );
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {/* Domain Expansion Full Screen Effect */}
      {showDomain && (
        <div className={`absolute inset-0 z-50 flex items-center justify-center transition-all duration-500 ${side === 'white' ? 'domain-void' : 'domain-shrine'}`}>
          <div className="relative text-center">
            <h2 className={`text-6xl font-black italic tracking-tighter mix-blend-difference ${side === 'white' ? 'text-cyan-400' : 'text-red-600'}`}>
              DOMAIN EXPANSION
            </h2>
            <p className="text-white text-xl font-bold mt-4 tracking-widest uppercase">
              {side === 'white' ? 'Unlimited Void' : 'Malevolent Shrine'}
            </p>
          </div>
        </div>
      )}

      {/* Target Square Effects */}
      <div 
        className="absolute w-[12.5%] h-[12.5%]"
        style={{ 
          left: `${(lastMove.to.charCodeAt(0) - 97) * 12.5}%`,
          top: `${(8 - parseInt(lastMove.to[1])) * 12.5}%`
        }}
      >
        {isCapture ? renderCaptureEffect() : (
          (classification === 'Brilliant' || classification === 'Great' || classification === 'Best') && (
            side === 'white' ? (
              <div className={`w-full h-full rounded-full animate-blue-impact ${classification === 'Brilliant' ? 'bg-cyan-400' : 'bg-blue-600'}`} />
            ) : (
              <div className="w-full h-full relative">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-red-600 animate-cleave origin-left" />
              </div>
            )
          )
        )}
      </div>

      {/* Floating Sparkles for Great Moves */}
      {classification === 'Great' && (
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
            <div 
              key={i}
              className={`absolute w-1 h-1 rounded-full animate-ping ${side === 'white' ? 'bg-cyan-400' : 'bg-red-500'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
