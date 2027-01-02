import { mdiStarCircle } from '@mdi/js';
import { formatScore } from '~/utils';
import { Icon } from './icon';

type Props = {
  score: number;
};

export const ScoreCounter = ({ score }: Props) => {
  const formatted = formatScore(score);
  const digits = Array.from(formatted, (char, slot) => ({ char, slot }));

  return (
    <div className="flex items-center">
      <Icon path={mdiStarCircle} size={2} />
      <div className="flex items-center text-3xl leading-none font-medium tabular-nums">
        <span className="sr-only">{formatted}</span>
        {digits.map(({ char, slot }) => (
          <span key={slot} aria-hidden="true" className="inline-block w-[0.64em] text-center">
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};
