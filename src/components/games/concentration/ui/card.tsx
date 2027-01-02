import { useAtomValue, useSetAtom } from 'jotai';
import { memo } from 'react';
import { flipCardAtom, getCardPropsAtom } from '../stores';
import { CardBackside } from './card-backside';
import { CardFrontside } from './card-frontside';

type CardProps = {
  index: number;
};

const CardComponent = ({ index }: CardProps) => {
  const { id, flipped, number } = useAtomValue(getCardPropsAtom(index));
  const flipCard = useSetAtom(flipCardAtom);

  return (
    <button
      type="button"
      aria-label={flipped ? `Card ${number + 1}, face up` : `Card ${index + 1}, face down`}
      aria-pressed={flipped}
      onClick={() => flipCard(id)}
    >
      <div className="relative aspect-[480/746] cursor-pointer [perspective:1000px]">
        <CardFrontside flipped={flipped} number={number} />
        <CardBackside flipped={flipped} />
      </div>
    </button>
  );
};

export const Card = memo(CardComponent);
