import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const primaryFill = variant === 'dark' ? '#122620' : '#F5F3EE';
  const wordmarkPrimary = variant === 'dark' ? 'text-[#122620]' : 'text-[#F5F3EE]';
  const wordmarkSecondary =
    variant === 'dark' ? 'text-[#55615C]' : 'text-[#F5F3EE]/70';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7 shrink-0"
        aria-hidden="true"
      >
        {/* Left vertical architectural ledger plinth */}
        <rect x="2.5" y="3" width="6.5" height="22" fill={primaryFill} />
        {/* Upper stepped credit plinth forming abstract B */}
        <path
          d="M11.5 3H17.5C20.5376 3 23 5.23858 23 8C23 10.7614 20.5376 13 17.5 13H11.5V3Z"
          fill={primaryFill}
        />
        {/* Lower stepped debit plinth */}
        <path
          d="M11.5 15H18.75C21.9256 15 24.5 17.2386 24.5 20C24.5 22.7614 21.9256 25 18.75 25H11.5V15Z"
          fill={primaryFill}
        />
        {/* Brass horizontal balance bar signifying ledger equilibrium */}
        <rect x="2.5" y="13.25" width="18.5" height="1.5" fill="#A87B36" />
      </svg>
      <span className="font-display text-[17px] leading-none tracking-[-0.02em]">
        <span className={`font-bold ${wordmarkPrimary}`}>Bramwell</span>{' '}
        <span className={`font-normal ${wordmarkSecondary}`}>Advisory</span>
      </span>
    </span>
  );
};
