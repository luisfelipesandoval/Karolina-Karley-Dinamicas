import React from 'react';

/**
 * Subtle static festive Christmas accent strip (deep purple & warm gold)
 * designed to add a gentle seasonal touch without distracting movement,
 * blinking lights, or performance overhead on mobile devices.
 */
export const ChristmasFestiveStrip: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="h-1.5 w-full bg-gradient-to-r from-[#5B21B6] via-[#D97706] to-[#5B21B6]"
    />
  );
};
