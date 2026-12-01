import { WHATSAPP_LOGO_SRC } from '../types/site';

interface WhatsAppBadgeProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<WhatsAppBadgeProps['size']>, string> = {
  xs: 'h-5 w-5 p-0.5',
  sm: 'h-6 w-6 p-0.5',
  md: 'h-8 w-8 p-1',
  lg: 'h-12 w-12 p-1.5',
};

export function WhatsAppBadge({ size = 'sm', className = '' }: WhatsAppBadgeProps) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-xs ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={WHATSAPP_LOGO_SRC}
        alt=""
        aria-hidden="true"
        className="h-full w-full rounded-full object-contain brightness-[1.08] contrast-[1.18]"
      />
    </span>
  );
}
