import { atom } from 'jotai';
import { atomFamily } from 'jotai-family';
import { INITIAL_LIFE } from './constants';
import { createMoles } from './create-moles';

const molesAtom = atom(createMoles());
const elapsedTimeAtom = atom(0);
const scoreAtom = atom(0);
const lifeAtom = atom(INITIAL_LIFE);

// Getter
export const getMolesAtom = atom((get) => get(molesAtom));
export const getMolePropsAtom = atomFamily((index: number) => atom((get) => get(molesAtom)[index]));
export const getScoreAtom = atom((get) => get(scoreAtom));
export const getLifeAtom = atom((get) => get(lifeAtom));

// Setter
export const decrementLifeAtom = atom(null, (_, set) => {
  set(lifeAtom, (prev) => Math.max(0, prev - 1));
});

export const resetLifeAtom = atom(null, (_, set) => {
  set(lifeAtom, INITIAL_LIFE);
});

export const resetMolesAtom = atom(null, (_, set) => {
  set(elapsedTimeAtom, 0);
  set(scoreAtom, 0);
  set(lifeAtom, INITIAL_LIFE);
  set(molesAtom, createMoles());
});

export const updateMolesAtom = atom(null, (get, set, delta: number) => {
  const nextTime = get(elapsedTimeAtom) + delta;
  set(elapsedTimeAtom, nextTime);

  const prevMoles = get(molesAtom);
  let hasChanged = false;

  const nextMoles = prevMoles.map((mole) => {
    const nextShow = nextTime >= mole.time;
    const nextHide = nextTime >= mole.time + mole.visibleDuration;

    if (mole.show === nextShow && mole.hide === nextHide) {
      return mole;
    }

    hasChanged = true;
    return {
      ...mole,
      show: nextShow,
      hide: nextHide,
    };
  });

  if (hasChanged) {
    set(molesAtom, nextMoles);
  }
});

export const hitGoodMoleAtom = atom(null, (get, set, index: number) => {
  const moles = get(molesAtom);
  const mole = moles[index];

  if (!mole || !mole.show || mole.hide || mole.hit) return;

  set(
    molesAtom,
    moles.map((m, i) => (i === index ? { ...m, hit: true } : m))
  );
  set(scoreAtom, (prev) => prev + 1);
});

export const hitBadMoleAtom = atom(null, (get, set, index: number) => {
  const moles = get(molesAtom);
  const mole = moles[index];

  if (!mole || !mole.show || mole.hide || mole.hit) return;

  set(
    molesAtom,
    moles.map((m, i) => (i === index ? { ...m, hit: true } : m))
  );
  set(decrementLifeAtom);
});
