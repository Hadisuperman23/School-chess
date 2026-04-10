import { useState, useEffect, useRef, useCallback } from 'react';
import { Chess } from 'chess.js';

export type EvalScore = { type: 'cp' | 'mate'; value: number };

export interface MoveReport {
  fenBefore: string;
  fenAfter: string;
  move: string;
  evaluation: EvalScore;   // eval AFTER the move
  bestMove: string;        // engine best move FROM fenBefore
  bestEval: EvalScore;     // eval if bestMove had been played
}

export const useStockfish = () => {
  const workerRef = useRef<Worker | null>(null);
  const [evaluation, setEvaluation] = useState<EvalScore | null>(null);
  const [bestMove, setBestMove] = useState<string | null>(null);
  const [isEngineReady, setIsEngineReady] = useState(false);
  const [isAnalyzingGame, setIsAnalyzingGame] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0); // 0-100

  useEffect(() => {
    const worker = new Worker('/stockfish.js');
    workerRef.current = worker;

    worker.onmessage = (e) => {
      const line = e.data;
      if (typeof line !== 'string') return;

      if (line === 'uciok') {
        setIsEngineReady(true);
      }

      if (line.startsWith('info') && line.includes('score')) {
        const parts = line.split(' ');
        const scoreIndex = parts.indexOf('score');
        if (scoreIndex !== -1 && scoreIndex + 2 < parts.length) {
          const type = parts[scoreIndex + 1] as 'cp' | 'mate';
          const value = parseInt(parts[scoreIndex + 2], 10);
          setEvaluation({ type, value });
        }
      }

      if (line.startsWith('bestmove')) {
        setBestMove(line.split(' ')[1]);
      }
    };

    worker.postMessage('uci');
    return () => worker.terminate();
  }, []);

  const analyzePosition = useCallback((fen: string, depth: number = 15) => {
    if (!workerRef.current) return;
    workerRef.current.postMessage('stop');
    workerRef.current.postMessage('position fen ' + fen);
    workerRef.current.postMessage('go depth ' + depth);
  }, []);

  /**
   * Analyze an entire game sequentially.
   * For each consecutive pair of FENs (before → after) it gets:
   *   1. The best move + best eval from fenBefore
   *   2. The actual eval of fenAfter
   * Returns a MoveReport for every move in the game.
   */
  const analyzeGame = useCallback(async (
    fens: string[],
    moves: string[],
    depth: number = 16,
    onProgress?: (pct: number) => void
  ): Promise<MoveReport[]> => {
    const worker = workerRef.current;
    if (!worker || fens.length < 2) return [];

    setIsAnalyzingGame(true);
    setAnalysisProgress(0);

    const totalMoves = fens.length - 1;
    const reports: MoveReport[] = [];
    
    // 1. Collect all unique FENs to analyze
    const uniqueFens = Array.from(new Set(fens));
    const cachedResults: Record<string, { eval: EvalScore; bestMove: string }> = {};

    const evalFen = (fen: string): Promise<{ eval: EvalScore; bestMove: string }> => {
      return new Promise((resolve) => {
        // Quick check for terminal positions with chess.js
        try {
          const game = new Chess(fen);
          if (game.isGameOver()) {
            let terminalEval: EvalScore;
            if (game.isCheckmate()) {
              // If it's checkmate, the score is 'mate 0' for the side to move
              terminalEval = { type: 'mate', value: 0 };
            } else {
              // Stalemate, Draw, etc.
              terminalEval = { type: 'cp', value: 0 };
            }
            resolve({ eval: terminalEval, bestMove: '(none)' });
            return;
          }
        } catch (e) {
          console.error("Chess.js error during terminal check:", e);
        }

        let lastEval: EvalScore = { type: 'cp', value: 0 };
        const handler = (e: MessageEvent) => {
          const line: string = e.data;
          if (typeof line !== 'string') return;

          if (line.startsWith('info') && line.includes('score')) {
            const parts = line.split(' ');
            const si = parts.indexOf('score');
            if (si !== -1 && si + 2 < parts.length) {
              lastEval = {
                type: parts[si + 1] as 'cp' | 'mate',
                value: parseInt(parts[si + 2], 10),
              };
            }
          }

          if (line.startsWith('bestmove')) {
            worker.removeEventListener('message', handler);
            const bm = line.split(' ')[1] || '(none)';
            resolve({ eval: lastEval, bestMove: bm });
          }
        };

        worker.addEventListener('message', handler);
        worker.postMessage('stop');
        worker.postMessage('position fen ' + fen);
        worker.postMessage('go depth ' + depth);
      });
    };

    // 2. Analyze each unique FEN once
    for (let i = 0; i < uniqueFens.length; i++) {
      const fen = uniqueFens[i];
      cachedResults[fen] = await evalFen(fen);
      
      const pct = Math.round(((i + 1) / uniqueFens.length) * 100);
      setAnalysisProgress(pct);
      onProgress?.(pct);
    }

    // 3. Reconstruct MoveReports
    for (let i = 0; i < totalMoves; i++) {
      const fenBefore = fens[i];
      const fenAfter = fens[i + 1];
      
      const beforeResult = cachedResults[fenBefore];
      const afterResult = cachedResults[fenAfter];

      reports.push({
        fenBefore,
        fenAfter,
        move: moves[i],
        evaluation: afterResult.eval,
        bestMove: beforeResult.bestMove,
        bestEval: beforeResult.eval,
      });
    }

    setAnalysisProgress(100);
    onProgress?.(100);
    setIsAnalyzingGame(false);
    return reports;
  }, []);

  return {
    analyzePosition,
    analyzeGame,
    evaluation,
    bestMove,
    isEngineReady,
    isAnalyzingGame,
    analysisProgress,
  };
};
