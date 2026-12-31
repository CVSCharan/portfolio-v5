interface ChapterHeroProps {
  metaLabel?: string;
  titlePrefix: string;
  description?: string;
  children?: React.ReactNode;
}

export function ChapterHero({
  metaLabel, titlePrefix, description, children,
}: ChapterHeroProps) {
  return (
    <header className="px-5 pb-9 sm:px-10 md:pb-14">
      {metaLabel && <p className="portfolio-kicker mb-4">{metaLabel}</p>}
      <h1 className="portfolio-page-heading">
        {titlePrefix}
      </h1>
      {description && (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
      {children}
    </header>
  );
}
