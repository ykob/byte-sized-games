import { cn } from '~/utils';
import { LifeMarker } from './life-marker';

type Props = {
  className?: string;
  current: number;
  max: 3 | 4 | 5;
};

export const LifeCounter = ({ className, current, max }: Props) => {
  const slots = Array.from({ length: max }, (_, i) => i + 1);

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <span className="sr-only">{`Life: ${current} of ${max}`}</span>
      {slots.map((slot) => {
        return <LifeMarker key={slot} lost={slot > current} />;
      })}
    </div>
  );
};
