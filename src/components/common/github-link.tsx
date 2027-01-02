import { mdiGithub } from '@mdi/js';
import { IconButton } from './button';

export const GithubLink = () => {
  return (
    <IconButton
      as="a"
      aria-label="GitHub repository"
      buttonType="secondary"
      circle
      href="https://github.com/ykob/byte-sized-games"
      iconPath={mdiGithub}
      target="_blank"
      rel="noreferrer"
    />
  );
};
