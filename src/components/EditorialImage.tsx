import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  aspectClassName = 'aspect-[4/5]',
  imgClassName = 'object-cover',
  fallbackLabel,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#E9E4D9] ${aspectClassName}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full block ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex items-end p-6 bg-[#E9E4D9] text-[#55615C]"
          role="img"
          aria-label={alt}
        >
          <span className="text-xs font-medium tracking-wide">
            {fallbackLabel || alt}
          </span>
        </div>
      )}
    </div>
  );
};
