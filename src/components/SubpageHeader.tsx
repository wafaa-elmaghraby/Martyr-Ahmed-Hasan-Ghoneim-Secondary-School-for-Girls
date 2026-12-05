import React from 'react';
import { SchoolPhoto } from './SchoolMedia';

interface SubpageHeaderProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt?: string;
}

export const SubpageHeader: React.FC<SubpageHeaderProps> = ({
  title,
  subtitle,
  imageSrc,
  imageAlt,
}) => {
  return (
    <header className="relative h-[250px] sm:h-[300px] w-full overflow-hidden bg-neutral-900">
      <SchoolPhoto
        src={imageSrc}
        alt={imageAlt || title}
        className="w-full h-full"
        imgClassName="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/45 flex items-end">
        <div className="max-w-[1140px] w-full mx-auto px-4 pb-8 sm:pb-10 text-white">
          <h1 className="font-oswald text-3xl sm:text-5xl font-bold tracking-[1.5px] leading-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-lg text-[#e4e3e5] font-light mt-1.5 max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </header>
  );
};
