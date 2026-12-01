interface BrandWordmarkProps {
  variant?: 'hero' | 'nav' | 'footer';
}

export function BrandWordmark({ variant = 'hero' }: BrandWordmarkProps) {
  if (variant === 'nav') {
    return (
      <span
        dir="ltr"
        className="font-display inline-flex items-baseline whitespace-nowrap text-[16px] leading-none font-bold tracking-tight min-[400px]:text-[19px] sm:text-2xl"
      >
        <span className="text-white">rihla</span>
        <span
          className="mx-[1px] font-normal italic"
          style={{ color: 'var(--gold)' }}
        >
          by
        </span>
        <span className="text-[#f7cf86]">mohamed</span>
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <span
        dir="ltr"
        className="font-display inline-flex items-baseline whitespace-nowrap text-2xl leading-none font-bold tracking-tight sm:text-3xl"
      >
        <span className="text-[#fff8ec]">rihla</span>
        <span
          className="mx-[1.5px] font-normal italic"
          style={{ color: 'var(--gold)' }}
        >
          by
        </span>
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #fff4d6 0%, #f4c164 48%, #e9a23b 100%)',
          }}
        >
          mohamed
        </span>
      </span>
    );
  }

  return (
    <span
      dir="ltr"
      className="font-display inline-flex flex-wrap items-baseline justify-center leading-[1.05] font-bold tracking-tight"
      style={{
        fontSize: 'clamp(35px, 9.2vw, 84px)',
        filter: 'drop-shadow(0 6px 22px rgba(0, 0, 0, 0.55))',
      }}
    >
      <span className="text-white">rihla</span>
      <span
        className="mx-[2px] font-normal italic sm:mx-[3px]"
        style={{
          color: '#f5be60',
          fontSize: '0.88em',
        }}
      >
        by
      </span>
      <span
        className="bg-clip-text text-transparent"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #fff8e7 0%, #f6c973 45%, #e9a23b 100%)',
        }}
      >
        mohamed
      </span>
    </span>
  );
}
