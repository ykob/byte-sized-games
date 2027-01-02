import type { PropsWithChildren } from 'react';
import { cn } from '~/utils';

type Props = PropsWithChildren<{
  className?: string;
  position?: 'top' | 'bottom';
}>;

export const GameUIContainer = ({ children, className, position = 'top' }: Props) => {
  return (
    <div
      className={cn(
        // Layout & Positioning
        'z-game-ui absolute right-[var(--gutter)] left-[var(--gutter)] [--gutter:calc(24/480*100cqw)]',
        position === 'top' ? 'top-[var(--gutter)]' : 'bottom-[var(--gutter)]',
        // Alignment
        'flex items-center justify-between',
        className
      )}
    >
      {children}
    </div>
  );
};
