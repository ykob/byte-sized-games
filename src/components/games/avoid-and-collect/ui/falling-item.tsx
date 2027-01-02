import { useAtomValue } from 'jotai';
import { ExplosionEffect } from '~/components/common';
import { cn } from '~/utils';
import { getFallingItemPropsAtom } from '../stores';
import { FallingItemImage } from './falling-item-image';
import { lanePositionClasses } from './lane-styles';

type Props = {
  index: number;
};

export const FallingItem = ({ index }: Props) => {
  const item = useAtomValue(getFallingItemPropsAtom(index));

  return (
    <div
      className={cn(
        // Layout & Position
        'absolute bottom-0',
        // Dynamic Lane Position
        lanePositionClasses[item.x]
      )}
    >
      <div
        className="absolute -top-[8cqw] -left-[8cqw] h-[16cqw] w-[16cqw]"
        style={{
          transform: `translate3d(0, ${item.y}cqh, 0)`,
        }}
      >
        <FallingItemImage hit={item.hit} type={item.type} />
        {item.type === 'FAULT' && item.hit === true && <ExplosionEffect />}
      </div>
    </div>
  );
};
