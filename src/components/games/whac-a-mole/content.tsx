import { useAtomValue } from 'jotai';
import { GameIntroduction, GameOver, GameUIContainer } from '~/components/common';
import { useGameManager } from './hooks';
import { getGameOverAtom, getIsPlayingAtom } from './stores';
import { FinalScore, LifeView, Moles, ScoreView, Timer } from './ui';

export const Content = () => {
  const { handleStartGame, handleResetGame } = useGameManager();
  const isPlaying = useAtomValue(getIsPlayingAtom);
  const gameOver = useAtomValue(getGameOverAtom);

  return (
    <div>
      <GameUIContainer>
        <LifeView />
        <Timer />
      </GameUIContainer>
      <Moles />
      <GameUIContainer position="bottom" className="justify-center">
        <ScoreView />
      </GameUIContainer>
      {!isPlaying && <GameIntroduction title="Whac a Mole" startGame={handleStartGame} />}
      {gameOver && <GameOver content={<FinalScore />} retryGame={handleResetGame} />}
    </div>
  );
};
