import { shuffleArray } from '~/utils';
import { TOTAL_MOLE_COUNT } from './constants';

export type MoleType = 'good' | 'bad';
export type Mole = {
  id: number;
  hit: boolean;
  hide: boolean;
  position: number;
  show: boolean;
  time: number;
  type: MoleType;
  visibleDuration: number;
};

const HOLE_COUNT = 9;
const INTRO_TIME = 500;
const TOTAL_GAME_TIME = 29500;
const HIT_MOLE_COUNT = 50;
const MAX_VISIBLE_DURATION = 1500;
const MIN_VISIBLE_DURATION = 750;
const JITTER = 200;

export const createMoles = (): Mole[] => {
  const moles: Mole[] = [];
  const baseMoleProps = {
    visibleDuration: 0,
    hit: false,
    hide: false,
    position: 0,
    show: false,
    time: 0,
  };
  const baseArray: Mole[] = shuffleArray([
    ...Array.from({ length: HIT_MOLE_COUNT }, (_, i) => {
      return {
        ...baseMoleProps,
        id: i,
        type: 'good' as MoleType,
      };
    }),
    ...Array.from({ length: TOTAL_MOLE_COUNT - HIT_MOLE_COUNT }, (_, i) => {
      return {
        ...baseMoleProps,
        id: i + HIT_MOLE_COUNT,
        type: 'bad' as MoleType,
      };
    }),
  ])
    .map((mole, i) => {
      const progress = i / (TOTAL_MOLE_COUNT - 1);
      const rushExponent = 1.2;
      const easedProgress = Math.pow(progress, rushExponent);
      const baseTime =
        (1.0 - easedProgress) * (TOTAL_GAME_TIME - MIN_VISIBLE_DURATION - JITTER - INTRO_TIME) +
        INTRO_TIME;
      const jitter = Math.random() * JITTER;
      const time = baseTime + jitter;

      return {
        ...mole,
        time,
      };
    })
    .sort((a, b) => a.time - b.time);

  const holeEndTimes = Array.from({ length: HOLE_COUNT }, () => 0);

  for (let i = 0; i < baseArray.length; i++) {
    const mole = baseArray[i];
    const progress = i / (TOTAL_MOLE_COUNT - 1);
    const visibleDuration =
      MAX_VISIBLE_DURATION - (MAX_VISIBLE_DURATION - MIN_VISIBLE_DURATION) * progress;

    const availableHoles: number[] = [];
    for (let hole = 0; hole < HOLE_COUNT; hole++) {
      if (mole.time >= holeEndTimes[hole]) {
        availableHoles.push(hole);
      }
    }

    let position: number;
    if (availableHoles.length > 0) {
      position = availableHoles[Math.floor(Math.random() * availableHoles.length)];
    } else {
      // 全穴が埋まっている場合は最も早く終了する穴をフォールバックとして選択し、無限ループを防ぐ
      position = holeEndTimes.reduce(
        (earliestHole, endTime, hole) =>
          endTime < holeEndTimes[earliestHole] ? hole : earliestHole,
        0
      );
    }

    holeEndTimes[position] = mole.time + visibleDuration;

    moles.push({
      ...mole,
      position,
      visibleDuration,
    });
  }

  return moles;
};
