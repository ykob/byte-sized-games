import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import {
  getGameOverAtom,
  getIsPlayingAtom,
  moveCatcherLeftAtom,
  moveCatcherRightAtom,
} from '../stores';

export const useKeyMove = () => {
  const isPlaying = useAtomValue(getIsPlayingAtom);
  const gameOver = useAtomValue(getGameOverAtom);
  const moveCatcherLeft = useSetAtom(moveCatcherLeftAtom);
  const moveCatcherRight = useSetAtom(moveCatcherRightAtom);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        moveCatcherLeft();
        return;
      }
      if (e.key === 'ArrowRight') {
        moveCatcherRight();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameOver, isPlaying, moveCatcherLeft, moveCatcherRight]);
};
