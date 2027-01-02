import { GameCard } from './game-card';

interface Page {
  url: string;
  title: string;
}

interface Props {
  pages: Page[];
}

export const GameList = ({ pages }: Props) => {
  return (
    <nav aria-label="Games" className="grid grid-cols-2 gap-4">
      {pages.map((page) => (
        <GameCard key={page.url} href={page.url} title={page.title} />
      ))}
    </nav>
  );
};
