import { useAtomValue, useSetAtom } from 'jotai';
import { useEffect } from 'react';
import {
  backOverCardsAtom,
  isMatchedAllCardsAtom,
  matchCardsAtom,
  onGameOverAtom,
  resetGameAtom,
  selectedCardNumbersAtom,
  startGameAtom,
} from '../stores';

export const useGameManager = () => {
  const selectedCardNumbers = useAtomValue(selectedCardNumbersAtom);
  const matchCards = useSetAtom(matchCardsAtom);
  const backOverCards = useSetAtom(backOverCardsAtom);

  useEffect(() => {
    if (selectedCardNumbers[1] === -1) {
      return;
    }

    if (selectedCardNumbers[0] === selectedCardNumbers[1]) {
      matchCards();
      return;
    }

    const timerId = setTimeout(() => {
      backOverCards();
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [selectedCardNumbers, matchCards, backOverCards]);

  const isMatchedAllCards = useAtomValue(isMatchedAllCardsAtom);
  const onGameOver = useSetAtom(onGameOverAtom);

  useEffect(() => {
    if (!isMatchedAllCards) {
      return;
    }

    const timerId = setTimeout(() => {
      onGameOver();
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [isMatchedAllCards, onGameOver]);

  // Handlers
  const startGame = useSetAtom(startGameAtom);
  const resetGame = useSetAtom(resetGameAtom);
  const handleStartGame = () => {
    startGame();
  };
  const handleRetryGame = () => {
    resetGame();
  };

  return {
    handleStartGame,
    handleRetryGame,
  };
};
