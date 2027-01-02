import { mdiTimer } from '@mdi/js';
import { zeroPadding } from '~/utils';
import { Icon } from './icon';

type TimerProps = {
  time: number;
};

export const Timer = ({ time }: TimerProps) => {
  const safeTime = Math.max(0, time);
  const second = Math.floor(safeTime / 1000);
  const millisecond = Math.floor((safeTime - second * 1000) / 10);
  const formatted = `${zeroPadding(second, 2)}.${zeroPadding(millisecond, 2)}`;
  const digits = Array.from(formatted, (char, slot) => ({ char, slot }));

  return (
    <div className="flex items-center">
      <Icon path={mdiTimer} size={2} />
      <div className="flex items-center text-3xl leading-none font-medium tabular-nums">
        <span className="sr-only">{formatted}</span>
        {digits.map(({ char, slot }) => (
          <span
            key={slot}
            aria-hidden="true"
            className={
              char === '.'
                ? 'inline-block w-[0.3em] text-center'
                : 'inline-block w-[0.64em] text-center'
            }
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};
