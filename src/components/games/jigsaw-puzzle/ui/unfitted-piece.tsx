import { useAtomValue, useSetAtom } from 'jotai';
import { memo, useEffect, useRef, useState } from 'react';
import { cn } from '~/utils';
import {
  getBoardSizeAtom,
  getGridAtom,
  getIsPieceGrabbingAtom,
  getPieceCursorPositionAtom,
  getPiecePropsAtom,
  grabPieceAtom,
  setCursorPositionAtom,
} from '../stores';
import { Piece } from './piece';

type UnfittedPieceProps = {
  index: number;
};

const UnfittedPieceComponent = ({ index }: UnfittedPieceProps) => {
  const { column, row } = useAtomValue(getGridAtom);
  const { fitted, x, y } = useAtomValue(getPiecePropsAtom(index));
  const cursorPosition = useAtomValue(getPieceCursorPositionAtom(index));
  const isGrabbing = useAtomValue(getIsPieceGrabbingAtom(index));
  const boardSize = useAtomValue(getBoardSizeAtom);
  const pieceRef = useRef<HTMLButtonElement>(null);
  const grabPiece = useSetAtom(grabPieceAtom);
  const setCursorPosition = useSetAtom(setCursorPositionAtom);
  const [rect, setRect] = useState({ left: 0, top: 0 });

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure DOM rect when piece position or board size changes
  useEffect(() => {
    const piece = pieceRef.current;
    if (!piece) return;

    setRect(piece.getBoundingClientRect());
  }, [x, y, boardSize]);

  const startGrab = (clientX: number, clientY: number) => {
    if (pieceRef.current) {
      setRect(pieceRef.current.getBoundingClientRect());
    }
    grabPiece(index);
    setCursorPosition({ x: clientX, y: clientY });
  };

  const transform = () => {
    if (!isGrabbing) {
      return {
        transform: 'translate3d(0, 0, 0)',
        transition: '0.3s ease-out',
      };
    }

    return {
      transform: `translate3d(${cursorPosition.x - rect.left}px, ${cursorPosition.y - rect.top}px, 0)`,
    };
  };

  return (
    <button
      type="button"
      aria-label={`Puzzle piece ${index + 1}`}
      disabled={fitted}
      ref={pieceRef}
      className={cn(
        // Layout & Position
        'absolute top-0 left-0 cursor-pointer',
        // Layering State
        isGrabbing && 'z-game-foreground',
        // Fitted Visibility
        fitted ? 'hidden' : 'opacity-100'
      )}
      style={{
        left: `calc(${x} / ${column - 1} * 70% + 15%)`,
        top: `calc(${y} / ${row - 1} * 60% + 20%)`,
      }}
      onMouseDown={(event) => {
        startGrab(event.clientX, event.clientY);
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        if (!touch) return;

        startGrab(touch.clientX, touch.clientY);
      }}
    >
      <div
        style={{
          width: `${boardSize.width / column}px`,
          height: `${boardSize.height / row}px`,
          marginLeft: `calc(-${boardSize.width / column}px / 2)`,
          marginTop: `calc(-${boardSize.height / row}px / 2)`,
          ...transform(),
        }}
      >
        <Piece index={index} />
      </div>
    </button>
  );
};

export const UnfittedPiece = memo(UnfittedPieceComponent);
