'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import dynamic from 'next/dynamic';
import type { Arrow, PieceDropHandlerArgs, SquareHandlerArgs } from 'react-chessboard/dist/types';
import { MoveClassification } from '@/lib/chessUtils';

// Dynamic import with SSR disabled is REQUIRED for react-chessboard in Next.js
const Chessboard = dynamic(() => import('react-chessboard').then((mod) => mod.Chessboard), { 
  ssr: false,
  loading: () => <div className="w-full aspect-square bg-gray-900 animate-pulse rounded-md" />
});

const CLASSIFICATION_SQUARE_COLOR: Record<string, string> = {
  Brilliant:  'rgba(0, 255, 255, 0.35)',
  Great:      'rgba(20, 184, 166, 0.35)',
  Best:       'rgba(34, 197, 94, 0.35)',
  Excellent:  'rgba(52, 211, 153, 0.30)',
  Good:       'rgba(59, 130, 246, 0.25)',
  Inaccuracy: 'rgba(234, 179, 8, 0.35)',
  Mistake:    'rgba(249, 115, 22, 0.35)',
  Blunder:    'rgba(239, 68, 68, 0.40)',
  Book:       'rgba(148, 163, 184, 0.20)',
};

interface Props {
  fen: string;
  onSquareClick?: (square: string) => void;
  customSquareStyles?: Record<string, React.CSSProperties>;
  evalPercent: number;
  onPieceDrop?: (args: PieceDropHandlerArgs) => boolean;
  // Review mode props
  lastMove?: { from: string; to: string } | null;
  bestMoveUci?: string | null;
  classification?: MoveClassification | null;
  tryAgainMode?: boolean;
  // Board orientation
  boardOrientation?: 'white' | 'black';
}

export default function ChessboardArea({
  fen,
  onSquareClick,
  customSquareStyles,
  evalPercent,
  onPieceDrop,
  lastMove,
  bestMoveUci,
  classification,
  tryAgainMode,
  boardOrientation = 'white',
}: Props) {
  // Build arrows
  const arrows: Arrow[] = useMemo(() => {
    const arr: Arrow[] = [];
    const showBestMoveArrow = !tryAgainMode && 
      (classification === 'Blunder' || classification === 'Mistake' || classification === 'Inaccuracy');

    if (showBestMoveArrow && bestMoveUci && bestMoveUci.length >= 4 && bestMoveUci !== '(none)') {
      arr.push({
        startSquare: bestMoveUci.slice(0, 2),
        endSquare:   bestMoveUci.slice(2, 4),
        color: 'rgba(34, 197, 94, 0.85)',
      });
    }

    const showLastMoveArrow = classification === 'Blunder' || classification === 'Mistake' || classification === 'Brilliant';
    if (lastMove && showLastMoveArrow) {
      arr.push({
        startSquare: lastMove.from,
        endSquare:   lastMove.to,
        color: classification === 'Blunder'   ? 'rgba(239,68,68,0.75)'  :
               classification === 'Mistake'   ? 'rgba(249,115,22,0.75)' :
               classification === 'Brilliant' ? 'rgba(0,255,255,0.75)'  :
               'rgba(255,255,255,0.35)',
      });
    }
    return arr;
  }, [lastMove, bestMoveUci, classification, tryAgainMode]);

  const squareStyles: Record<string, React.CSSProperties> = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = { ...(customSquareStyles ?? {}) };
    if (lastMove && classification) {
      const color = CLASSIFICATION_SQUARE_COLOR[classification] ?? 'rgba(255,255,255,0.15)';
      styles[lastMove.from] = { backgroundColor: color };
      styles[lastMove.to]   = { backgroundColor: color };
    }
    if (tryAgainMode && bestMoveUci && bestMoveUci.length >= 4) {
      styles[bestMoveUci.slice(2, 4)] = {
        backgroundColor: 'rgba(34, 197, 94, 0.3)',
        boxShadow: 'inset 0 0 0 3px rgb(34,197,94)',
      };
    }
    return styles;
  }, [lastMove, classification, customSquareStyles, tryAgainMode, bestMoveUci]);

  return (
    <div className="flex gap-6 items-center justify-center p-8 flex-1 h-full relative">
      {/* Eval Bar */}
      <div className="w-10 h-[65vh] rounded-xl flex flex-col-reverse overflow-hidden border border-red-900/50 bg-[#0a0a0a] shadow-lg shadow-black/80 relative transition-all drop-shadow-lg">
        <div
          className="w-full transition-all duration-700 ease-out bg-[#eeeeee]"
          style={{ height: `${evalPercent}%` }}
        />
        <div className="absolute inset-0 border border-white/10 mix-blend-overlay rounded-xl pointer-events-none" />
      </div>

      {/* Board Container */}
      <div className="flex-1 max-w-[65vh] w-full aspect-square shadow-[0_0_50px_rgba(139,0,0,0.3)] rounded-md border-4 border-black box-content relative">
        <div className={`absolute inset-0 blur-xl opacity-20 -z-10 transition-all duration-700 ${
          classification === 'Blunder'   ? 'bg-red-600 animate-pulse' :
          classification === 'Brilliant' ? 'bg-cyan-500 animate-pulse' :
          classification === 'Mistake'   ? 'bg-orange-500' :
          'bg-red-900'
        }`} />

        <Chessboard
          options={{
            id: "main-board",
            position: fen,
            onPieceDrop: onPieceDrop,
            onSquareClick: (args: SquareHandlerArgs) => onSquareClick?.(args.square),
            squareStyles: squareStyles,
            darkSquareStyle: { backgroundColor: '#120000' },
            lightSquareStyle: { backgroundColor: '#4a0000' },
            boardOrientation: boardOrientation,
            animationDurationInMs: 300,
            arrows: arrows,
          }}
        />

        {tryAgainMode && (
          <div className="absolute bottom-0 left-0 right-0 bg-yellow-500/90 text-black text-xs font-bold text-center py-1.5 tracking-widest uppercase">
            🎯 Find the Best Move!
          </div>
        )}
      </div>
    </div>
  );
}
