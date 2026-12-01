interface PageHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ badge, title, subtitle }: PageHeaderProps) {
  return (
    <>
      <section className="subhero-bg px-4 py-8 text-center text-white sm:px-5 sm:py-14">
        <div className="mx-auto max-w-[840px]">
          <span
            className="inline-block rounded-full px-4 py-1 text-xs font-bold sm:px-5 sm:py-1.5 sm:text-sm"
            style={{ backgroundColor: 'var(--gold)', color: '#2b1d00' }}
          >
            {badge}
          </span>
          <h1 className="font-display mt-3 text-3xl font-bold text-white sm:mt-4 sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-2.5 max-w-[640px] text-sm text-[#e6eedd] sm:mt-3 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </section>
      <div className="stripe" aria-hidden="true" />
    </>
  );
}
