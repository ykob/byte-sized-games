import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { useIsTimerExpired, useTimer } from '~/hooks';
import {
  GAME_DURATION_MS,
  getGameOverAtom,
  getIsPlayingAtom,
  getLifeAtom,
  onGameOverAtom,
  resetGameAtom,
  startGameAtom,
  updateMolesAtom,
} from '../stores';

export const useGameManager = () => {
  const updateMoles = useSetAtom(updateMolesAtom);
  const {
    start: startTimer,
    stop: stopTimer,
    pause: pauseTimer,
    play: playTimer,
  } = useTimer({
    limit: GAME_DURATION_MS,
    update: updateMoles,
  });
  const isPlaying = useAtomValue(getIsPlayingAtom);
  const gameOver = useAtomValue(getGameOverAtom);
  const startGame = useSetAtom(startGameAtom);
  const resetGame = useSetAtom(resetGameAtom);

  // Visibility API handling
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!isPlaying || gameOver) return;

      if (document.visibilityState === 'hidden') {
        pauseTimer();
      } else {
        playTimer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [gameOver, isPlaying, pauseTimer, playTimer]);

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
