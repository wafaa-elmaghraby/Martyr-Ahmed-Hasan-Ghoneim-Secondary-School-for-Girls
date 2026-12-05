import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

interface SchoolPhotoProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
}

export const SchoolPhoto: React.FC<SchoolPhotoProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  caption,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-black/10 backdrop-blur-sm ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-6 text-center text-white/80 text-sm bg-neutral-900">
          <span>{alt || SCHOOL_INFO.name.en}</span>
        </div>
      )}
      {caption && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-4 py-3 text-white text-xs sm:text-sm">
          {caption}
        </div>
      )}
    </div>
  );
};
