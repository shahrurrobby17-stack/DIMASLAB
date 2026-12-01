import { useState } from 'react';
import { Bike } from 'lucide-react';

interface AutomotiveImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
}

export function AutomotiveImage({
  src,
  alt,
  caption,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: AutomotiveImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#EEF1F4] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#ECEFF3] to-[#E1E6EC] text-[#4A5568]">
          <Bike className="w-10 h-10 mb-3 text-[#64748B]" strokeWidth={1.5} />
          <p className="text-sm font-medium text-[#1E293B] max-w-xs">{alt}</p>
        </div>
      )}
      {caption && (
        <figcaption className="px-4 py-2.5 text-xs text-[#525E6E] border-t border-[#E2E6EA] bg-white">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
