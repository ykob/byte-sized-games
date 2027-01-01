import { useSetAtom } from 'jotai';
import { useEffect } from 'react';
import { releasePieceAtom, setCursorPositionAtom } from '~/components/games/jigsaw-puzzle/stores';

const judgeFitPiece = (x: number, y: number) => {
  const elements = document.elementsFromPoint(x, y);

  if (elements.length === 0) {
    return -1;
  }

  const element = elements.find((el) => el instanceof HTMLDivElement && el.dataset.pieceIndex);

  if (element instanceof HTMLDivElement && element.dataset.pieceIndex) {
    return parseInt(element.dataset.pieceIndex, 10);
  }
  return -1;
};

export const usePuzzleDrag = () => {
  const releasePiece = useSetAtom(releasePieceAtom);
  const setCursorPosition = useSetAtom(setCursorPositionAtom);

  useEffect(() => {
    const handleMove = (event: MouseEvent | TouchEvent) => {
      const point = event instanceof MouseEvent ? event : event.touches[0];
      if (!point) return;

      setCursorPosition({ x: point.clientX, y: point.clientY });
    };
    const handleEnd = (event: MouseEvent | TouchEvent) => {
      const point = event instanceof MouseEvent ? event : event.changedTouches[0];
      if (!point) return;

      const index = judgeFitPiece(point.clientX, point.clientY);

      releasePiece(index);
    };

    window.addEventListener('touchmove', handleMove);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchend', handleEnd);
    window.addEventListener('mouseup', handleEnd);

    return () => {
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchend', handleEnd);
      window.removeEventListener('mouseup', handleEnd);
    };
  }, [releasePiece, setCursorPosition]);
};
