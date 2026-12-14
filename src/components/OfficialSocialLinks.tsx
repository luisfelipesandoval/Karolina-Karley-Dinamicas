import React from 'react';
import { ExternalLink } from 'lucide-react';
import { OFFICIAL_SOCIAL_LINKS, OfficialSocialLink } from '../utils/raffleLogic';

const SocialPlatformIcon: React.FC<{
  platform: OfficialSocialLink['platform'];
  className?: string;
}> = ({ platform, className = 'h-6 w-6' }) => {
  switch (platform) {
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" fill="currentColor" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
  }
};

export const OfficialSocialLinksGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {OFFICIAL_SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`official-channel-${item.platform}`}
          className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border-2 border-[#5B21B6] bg-white px-5 py-4 text-left text-[#1E0B36] shadow-sm transition-colors hover:bg-[#F7F2FF]"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#5B21B6] text-white">
              <SocialPlatformIcon platform={item.platform} className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl font-black text-[#1E0B36]">
                {item.label}
              </p>
              <p className="text-base font-semibold text-[#4A3566]">
                {item.platform === 'tiktok' ? '@karolinakarley2' : '@karolinakarley12'}
              </p>
            </div>
          </div>
          <ExternalLink
            className="h-5 w-5 shrink-0 text-[#5B21B6]"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
};
