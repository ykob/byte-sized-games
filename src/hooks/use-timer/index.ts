import { useCallback, useEffect, useRef } from 'react';
import { expireTimer, getTimerState, resetTimer, startTimer, updateTime } from './store';

type UseTimerProps = {
  limit?: number | null;
  update?: (delta: number) => void;
};

export const useTimer = ({ limit = null, update: onUpdate }: UseTimerProps = {}) => {
  const timeRef = useRef(0);
  const prevTimeRef = useRef(0);
  const frameRef = useRef(0);
  const isRunningRef = useRef(false);
  const limitRef = useRef(limit);
  const onUpdateRef = useRef(onUpdate);

  useEffect(() => {
    limitRef.current = limit;
    onUpdateRef.current = onUpdate;
  }, [limit, onUpdate]);

  const scheduleTick = useCallback(() => {
    const tick = (timestamp: number) => {
      if (!isRunningRef.current) return;

      const deltaTime = prevTimeRef.current === 0 ? 0 : timestamp - prevTimeRef.current;
      prevTimeRef.current = timestamp;

      const currentLimit = limitRef.current;
      const nextTime = timeRef.current + deltaTime;

      if (currentLimit !== null && nextTime >= currentLimit) {
        const clampedDelta = Math.max(0, currentLimit - timeRef.current);
        isRunningRef.current = false;
        timeRef.current = currentLimit;
        onUpdateRef.current?.(clampedDelta);
        expireTimer(currentLimit);
        return;
      }

      timeRef.current = nextTime;
      updateTime(nextTime);
      onUpdateRef.current?.(deltaTime);

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
  }, []);

  const start = useCallback(() => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    prevTimeRef.current = 0;
    timeRef.current = 0;
    startTimer();
    scheduleTick();
  }, [scheduleTick]);

  const pause = useCallback(() => {
    if (!isRunningRef.current || getTimerState().isExpired) return;
    isRunningRef.current = false;
    cancelAnimationFrame(frameRef.current);
  }, []);

  const play = useCallback(() => {
    if (isRunningRef.current || getTimerState().isExpired) return;
    isRunningRef.current = true;
    prevTimeRef.current = 0;
    scheduleTick();
  }, [scheduleTick]);

  const stop = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    isRunningRef.current = false;
    prevTimeRef.current = 0;
    timeRef.current = 0;
    resetTimer();
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(frameRef.current);
      isRunningRef.current = false;
      prevTimeRef.current = 0;
      timeRef.current = 0;
      resetTimer();
    };
  }, []);

  return {
    pause,
    play,
    start,
    stop,
  };
};
