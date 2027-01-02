import { useAtomValue } from 'jotai';
import { LifeCounter } from '~/components/common';
import { INITIAL_LIFE, getLifeAtom } from '../stores';

export const LifeView = () => {
  const life = useAtomValue(getLifeAtom);

  return <LifeCounter current={life} max={INITIAL_LIFE} />;
};
