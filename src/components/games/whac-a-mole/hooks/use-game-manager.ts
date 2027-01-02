import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useIsTimerExpired, useTimer } from '~/hooks';
import {
  GAME_DURATION_MS,
  getIsPlayingAtom,
  getLifeAtom,
  onGameOverAtom,
  resetGameAtom,
  startGameAtom,
  updateMolesAtom,
} from '../stores';

export const useGameManager = () => {
  const updateMoles = useSetAtom(updateMolesAtom);
  const { start: startTimer, stop: stopTimer } = useTimer({
    limit: GAME_DURATION_MS,
    update: updateMoles,
  });
  const startGame = useSetAtom(startGameAtom);
  const resetGame = useSetAtom(resetGameAtom);

  const handleStartGame = () => {
    startGame();
    startTimer();
  };

  const handleResetGame = () => {
    resetGame();
    startTimer();
  };

  // Game over handling
  const life = useAtomValue(getLifeAtom);
  const isPlaying = useAtomValue(getIsPlayingAtom);
  const isTimerExpired = useIsTimerExpired();
  const onGameOver = useSetAtom(onGameOverAtom);

  useEffect(() => {
    if (isPlaying && (isTimerExpired || life <= 0)) {
      onGameOver();
      stopTimer();
    }
  }, [isPlaying, isTimerExpired, life, onGameOver, stopTimer]);

  return {
    handleStartGame,
    handleResetGame,
  };
};
