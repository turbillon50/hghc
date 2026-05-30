interface PageHeaderProps {
  eyebrow: string;
  title: string;
}

export function PageHeader({ eyebrow, title }: PageHeaderProps) {
  return (
    <header className="mb-stack-md animate-fade-up">
      <p className="mb-1 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
      <h1 className="font-display text-2xl font-semibold tracking-tight text-on-background">
        {title}
      </h1>
    </header>
  );
}
