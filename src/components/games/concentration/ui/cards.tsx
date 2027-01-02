import { cn } from '~/utils';
import { Card } from './card';

const cardIndices = Array.from({ length: 12 }, (_, i) => i);

export const Cards = () => {
  return (
    <div
      className={cn(
        // Layout & Position
        'absolute inset-0 h-full w-full px-[calc(32/640*100cqw)]',
        // Grid & Alignment
        'grid grid-cols-4 place-content-center gap-2',
        // Perspective
        '[perspective:100px]'
      )}
    >
      {cardIndices.map((cardIndex) => {
        return <Card key={`card-${cardIndex}`} index={cardIndex} />;
      })}
    </div>
  );
};
