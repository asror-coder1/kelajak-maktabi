interface Props {
  title?: string;
  subtitle?: string;
  badge?: string;
}

const PageHeader = ({ title, subtitle, badge }: Props) => {
  return (
    <div className="mb-6 md:mb-8">
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full neon-border text-[10px] font-semibold uppercase tracking-widest mb-3">
          <span className="text-neon-cyan">●</span>
          <span className="text-foreground/80">{badge}</span>
        </div>
      )}
      <h1 className="font-display font-bold text-3xl md:text-4xl">
        {title?.includes(" ") ? (
          <>
            {title.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gradient">{title.split(" ").slice(-1)}</span>
          </>
        ) : (
          <span className="text-gradient">{title}</span>
        )}
      </h1>
      {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
    </div>
  );
};

export default PageHeader;
