import { TOTAL_MOLE_COUNT } from '../stores';
import { Mole } from './mole';

const moleIndices = Array.from({ length: TOTAL_MOLE_COUNT }, (_, i) => i);

export const Moles = () => {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative aspect-square w-full max-w-[540px] bg-[#ccc]">
        {moleIndices.map((index) => (
          <Mole key={index} index={index} />
        ))}
      </div>
    </div>
  );
};
