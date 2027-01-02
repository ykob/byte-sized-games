import { useAtomValue } from 'jotai';
import { memo, useEffect, useRef, useState } from 'react';
import { cn } from '~/utils';
import {
  getBoardSizeAtom,
  getGridAtom,
  getIsPeaceGrabbingAtom,
  getPieceCursorPositionAtom,
  getPiecePropsAtom,
} from '../stores';
import { Piece } from './piece';

type FittedPieceProps = {
  index: number;
};

const FittedPieceComponent = ({ index }: FittedPieceProps) => {
  const { column, row } = useAtomValue(getGridAtom);
  const { fitted } = useAtomValue(getPiecePropsAtom(index));
  const cursorPosition = useAtomValue(getPieceCursorPositionAtom(index));
  const isGrabbing = useAtomValue(getIsPeaceGrabbingAtom(index));
  const boardSize = useAtomValue(getBoardSizeAtom);
  const pieceRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState({ left: 0, top: 0 });

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure DOM rect when board size or grab state changes
  useEffect(() => {
    const piece = pieceRef.current;
    if (!piece) return;

    setRect(piece.getBoundingClientRect());
  }, [boardSize, isGrabbing]);

  const transform = () => {
    if (!isGrabbing) {
      return {
        transform: 'translate3d(0, 0, 0)',
        transition: '0.1s ease-out',
      };
    }

    const x = cursorPosition.x - rect.left - boardSize.width / 2 / column;
    const y = cursorPosition.y - rect.top - boardSize.height / 2 / row;

    return {
      transform: `translate3d(${x}px, ${y}px, 0)`,
      transition: '0s',
      zIndex: 9999,
    };
  };

  return (
    <div
      data-piece-index={index}
      ref={pieceRef}
      className={cn(
        // Layout & Position
        'z-game-content relative',
        // Fitted Opacity
        fitted ? 'opacity-100' : 'opacity-0'
      )}
    >
      <div
        className="h-full w-full text-white"
        style={{
          ...transform(),
        }}
      >
        <Piece index={index} />
      </div>
    </div>
  );
};

export const FittedPiece = memo(FittedPieceComponent);
