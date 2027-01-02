import ExplosionImage from '~/assets/img/common/explosion.png';

export const ExplosionEffect = () => {
  return (
    <img className="absolute inset-0 animate-explosion" src={ExplosionImage.src} alt="Explosion" />
  );
};
