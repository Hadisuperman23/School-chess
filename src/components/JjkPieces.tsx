'use client';

import React from 'react';
import { 
  User, 
  Skull, 
  Zap, 
  Sword, 
  Bird, 
  Circle, 
  Snowflake, 
  Dog, 
  Brain, 
  Wind,
  Hand,
  Shield
} from 'lucide-react';

interface PieceProps {
  isDragging?: boolean;
}

/* ─────────────────────────────────────────────
   WHITE (GOJO TEAM)
   ───────────────────────────────────────────── */

const GojoKing = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-md animate-pulse" />
    <User size="80%" className="text-white drop-shadow-[0_0_8px_rgba(0,245,255,1)]" strokeWidth={1.5} />
    <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-spin-slow" />
  </div>
);

const RikaQueen = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <div className="absolute inset-0 bg-purple-900/40 rounded-full blur-lg" />
    <Skull size="80%" className="text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
    <div className="absolute top-0 text-[10px] text-purple-200 font-bold opacity-50">QUEEN</div>
  </div>
);

const YujiRook = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Zap size="75%" className="text-red-500 drop-shadow-[0_0_12px_rgba(255,0,0,1)] animate-bounce" />
    <div className="absolute bottom-1 bg-red-900/80 px-1 rounded text-[8px] text-white border border-red-500">YUJI</div>
  </div>
);

const MahoragaBishop = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Sword size="80%" className="text-gray-200 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
    <div className="absolute inset-0 border-[3px] border-white/20 rounded-full rotate-45" />
    <div className="absolute -top-1 text-[8px] font-black text-white bg-black/50 p-0.5">MAHORAGA</div>
  </div>
);

const NueKnight = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Bird size="75%" className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
    <Zap size="30%" className="absolute top-0 right-0 text-cyan-400 animate-pulse" />
  </div>
);

const CursedOrbPawn = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Circle size="50%" className="fill-cyan-500 text-cyan-300 animate-pulse" />
    <div className="absolute inset-2 border border-cyan-400/50 rounded-full scale-110" />
  </div>
);

/* ─────────────────────────────────────────────
   BLACK (SUKUNA TEAM)
   ───────────────────────────────────────────── */

const SukunaKing = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <div className="absolute inset-0 bg-red-950/60 rounded-full blur-xl" />
    <User size="85%" className="text-red-600 drop-shadow-[0_0_15px_rgba(255,0,0,1)]" strokeWidth={2.5} />
    <div className="absolute -top-2 flex gap-1">
      <div className="w-1 h-3 bg-red-800 rotate-12" />
      <div className="w-1 h-3 bg-red-800 -rotate-12" />
    </div>
  </div>
);

const UraumeQueen = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Snowflake size="85%" className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,1)]" />
    <div className="absolute inset-0 bg-blue-400/10 rounded-full border border-white/20" />
  </div>
);

const KenjakuRook = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Brain size="75%" className="text-red-700 opacity-90" />
    <div className="absolute top-1/2 left-0 right-0 h-px bg-black border-t border-red-500/50" />
    <div className="absolute bottom-1 text-[8px] text-red-500 font-bold">KENJAKU</div>
  </div>
);

const SnakeBishop = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Wind size="80%" className="text-green-700 drop-shadow-[0_0_8px_rgba(21,128,61,0.8)]" />
    <div className="absolute text-[8px] font-bold text-green-300 bottom-1">SNAKE</div>
  </div>
);

const DivineDogKnight = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Dog size="80%" className="text-gray-800 drop-shadow-[0_0_10px_rgba(0,0,0,1)]" />
    <div className="absolute top-0 left-0 w-2 h-2 bg-red-600 rounded-full animate-pulse" />
  </div>
);

const FingerPawn = () => (
  <div className="relative flex items-center justify-center w-full h-full">
    <Hand size="60%" className="text-orange-900 border-b-2 border-red-900 rotate-180" />
    <div className="absolute bottom-2 w-1 h-4 bg-red-900/50 blur-[2px]" />
  </div>
);

export const JJK_PIECES = {
  wK: ({ isDragging }: PieceProps) => <GojoKing />,
  wQ: ({ isDragging }: PieceProps) => <RikaQueen />,
  wR: ({ isDragging }: PieceProps) => <YujiRook />,
  wB: ({ isDragging }: PieceProps) => <MahoragaBishop />,
  wN: ({ isDragging }: PieceProps) => <NueKnight />,
  wP: ({ isDragging }: PieceProps) => <CursedOrbPawn />,
  bK: ({ isDragging }: PieceProps) => <SukunaKing />,
  bQ: ({ isDragging }: PieceProps) => <UraumeQueen />,
  bR: ({ isDragging }: PieceProps) => <KenjakuRook />,
  bB: ({ isDragging }: PieceProps) => <SnakeBishop />,
  bN: ({ isDragging }: PieceProps) => <DivineDogKnight />,
  bP: ({ isDragging }: PieceProps) => <FingerPawn />,
};
