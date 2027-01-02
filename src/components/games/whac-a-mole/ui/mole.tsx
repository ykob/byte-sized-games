import { useAtomValue, useSetAtom } from 'jotai';
import { memo } from 'react';
import { cn } from '~/utils';
import { getMolePropsAtom, hitBadMoleAtom, hitGoodMoleAtom } from '../stores';
import { MoleBad } from './mole-bad';
import { MoleGood } from './mole-good';

type MoleProps = {
  index: number;
};

const MoleComponent = ({ index }: MoleProps) => {
  const { hide, hit, position, show, type } = useAtomValue(getMolePropsAtom(index));
  const hitBadMole = useSetAtom(hitBadMoleAtom);
  const hitGoodMole = useSetAtom(hitGoodMoleAtom);

  const handleClick = () => {
    if (type === 'good') {
      hitGoodMole(index);
    } else {
      hitBadMole(index);
    }
  };

  const isInteractive = show && !hide && !hit;

  return (
    <button
      type="button"
      aria-hidden={!isInteractive}
      tabIndex={isInteractive ? 0 : -1}
      className={cn(
        // Layout & Sizing
        'absolute h-[33.33%] w-[33.33%] overflow-hidden',
        // Interactive State
        show && !hide ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none',
        // Hit State & Layering
        hit && 'z-game-foreground pointer-events-none overflow-visible'
      )}
      style={{
        top: `${(position % 3) * 33.333}%`,
        left: `${Math.floor(position / 3) * 33.333}%`,
      }}
      onClick={handleClick}
    >
      {type === 'good' ? (
        <MoleGood show={show} hide={hide} hit={hit} />
      ) : (
        <MoleBad show={show} hide={hide} hit={hit} />
      )}
    </button>
  );
};

export const Mole = memo(MoleComponent);
