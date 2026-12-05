import React from 'react';

interface SchoolCrestProps {
  className?: string;
  size?: number;
  variant?: 'reversed' | 'navy';
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({
  className = '',
  size = 56,
  variant = 'reversed',
}) => {
  const stroke = variant === 'reversed' ? '#ffffff' : '#1c1a3c';
  const accent = variant === 'reversed' ? '#e4e3e5' : '#226aa1';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Martyr Ahmed Hassan Ghoneim Secondary School for Girls Crest"
    >
      <circle cx="40" cy="40" r="35" stroke={stroke} strokeWidth="2.2" />
      <circle cx="40" cy="40" r="29" stroke={accent} strokeWidth="1" strokeDasharray="3 2" />
      {/* Open book representing knowledge and the campus Vision & Mission mural */}
      <path
        d="M22 48C27 44 34 44 40 48C46 44 53 44 58 48V33C53 29 46 29 40 33C34 29 27 29 22 33V48Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="40" y1="33" x2="40" y2="48" stroke={stroke} strokeWidth="1.8" />
      {/* Crest star */}
      <path
        d="M40 16L42.8 22.5L49.5 23.2L44.5 27.6L46 34L40 30.5L34 34L35.5 27.6L30.5 23.2L37.2 22.5L40 16Z"
        stroke={stroke}
        strokeWidth="1.5"
        fill="none"
      />
      <text
        x="40"
        y="61"
        textAnchor="middle"
        fill={stroke}
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="Oswald, sans-serif"
      >
        WEST MANSOURA
      </text>
    </svg>
  );
};
