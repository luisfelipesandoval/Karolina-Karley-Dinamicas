import React, { useState } from 'react';
import {
  Calendar,
  Car,
  Truck,
  Smartphone,
  Laptop,
  Zap,
  Gamepad2,
  Banknote,
  Gift,
  Clock,
  ExternalLink,
  Archive,
  Search,
} from 'lucide-react';
import {
  DECEMBER_SEVEN_CARS_DYNAMIC,
  DECEMBER_FLASH_DYNAMIC,
  NOVEMBER_PRIZES,
  PARTICIPANT_SEARCH_COPY,
  UNOFFICIAL_PAGE_COPY,
  PrizeCategory,
  PrizeItem,
} from '../utils/raffleLogic';
import { ElfOrnament, SnowmanOrnament } from './ChristmasDecorations';
import { ParticipantSearchSection } from './ParticipantSearchSection';

export type DynamicTabKey = 'seven-cars' | 'flash-frontier' | 'previous';

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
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

const CleanPrizeIcon: React.FC<{ category: PrizeCategory }> = ({ category }) => {
  switch (category) {
    case 'car':
      return <Car className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'pickup':
      return <Truck className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'phone':
      return <Smartphone className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'laptop':
      return <Laptop className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'scooter':
      return <Zap className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'console':
      return <Gamepad2 className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'cash':
      return <Banknote className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
    case 'basket':
      return <Gift className="h-14 w-14 stroke-[1.8]" aria-hidden="true" />;
  }
};

const PrizeCard: React.FC<{ prize: PrizeItem }> = ({ prize }) => {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasImage = Boolean(prize.imageUrl) && !imageError;

  // Prizes without an image: clean centered icon card in purple/lilac Christmas style
  if (!hasImage) {
    return (
      <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E9D5FF]/70 bg-gradient-to-b from-white via-[#FAF5FF] to-[#F3E8FF] px-5 py-6 text-[#230B3F] shadow-xl transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-2xl">
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#4C1D95] to-[#7E22CE] text-[#FACC15] shadow-lg transition-transform duration-300 group-hover:scale-105">
            <CleanPrizeIcon category={prize.category} />
          </div>
          {prize.colorTag && (
            <p className="mt-3 text-center text-xs font-extrabold tracking-wide text-[#5B21B6]">
              {prize.colorTag}
            </p>
          )}
        </div>

        <div className="mt-2 flex flex-1 items-center justify-center px-1 text-center">
          <h3 className="font-display text-lg leading-snug font-black text-[#230B3F] sm:text-xl">
            {prize.title}
          </h3>
        </div>
      </article>
    );
  }

  // Car with image (Jeep Compass / November cars): frameless floating with mix-blend-multiply
  if (prize.category === 'car') {
    return (
      <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E9D5FF]/80 bg-gradient-to-b from-white via-[#FAF5FF] to-[#F3E8FF] px-5 pt-4 pb-6 text-[#230B3F] shadow-xl transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-2xl">
        <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center">
          <img
            src={prize.imageUrl}
            alt={prize.altText}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            onError={() => setImageError(true)}
            style={{
              maskImage:
                'radial-gradient(ellipse 84% 78% at 50% 52%, black 62%, transparent 98%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 84% 78% at 50% 52%, black 62%, transparent 98%)',
            }}
            className={`relative z-10 h-full w-full object-contain mix-blend-multiply brightness-[1.12] contrast-[1.08] transition-all duration-300 ease-out group-hover:scale-[1.04] ${
              isLoaded ? 'opacity-100' : 'opacity-90'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none -mt-5 h-5 w-4/5 shrink-0 rounded-[100%] bg-[#230B3F]/25 blur-md transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {prize.isReferential && (
          <p className="mt-1.5 text-center text-xs font-semibold tracking-wide text-[#6D28D9]/80">
            Imagen referencial
          </p>
        )}

        <div className="mt-2 flex flex-1 items-center justify-center px-1 text-center">
          <h3 className="font-display text-lg leading-snug font-black text-[#230B3F] sm:text-xl">
            {prize.title}
          </h3>
        </div>
      </article>
    );
  }

  // Lilac-background prizes with existing images (cash, PlayStation, basket)
  return (
    <article
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #E9D5FF 0%, #DEC7F8 55%, #D5B8F5 100%)',
      }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F3E8FF]/70 text-[#230B3F] shadow-xl transition-all duration-200 ease-out hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-t-3xl">
        <img
          src={prize.imageUrl}
          alt={prize.altText}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setImageError(true)}
          className={`h-full w-full rounded-t-3xl object-cover transition-all duration-300 ease-out group-hover:scale-[1.04] ${
            isLoaded ? 'opacity-100' : 'opacity-90'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#D5B8F5] to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-5 pt-3 pb-6 text-center">
        {prize.isReferential && (
          <p className="mb-1 text-center text-xs font-semibold tracking-wide text-[#4C1D95]/85">
            Imagen referencial
          </p>
        )}
        <h3 className="font-display text-lg leading-snug font-black text-[#230B3F] sm:text-xl">
          {prize.title}
        </h3>
      </div>
    </article>
  );
};

const UpcomingSearchCard: React.FC = () => (
  <div
    data-testid="upcoming-search-card"
    className="mt-8 rounded-3xl border-2 border-[#FACC15] bg-[#3B106C] p-6 text-white shadow-xl sm:p-8"
  >
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FACC15] text-[#230B3F] shadow-md">
          <Search className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
        </div>
        <div>
          <span className="inline-block rounded-xl bg-[#FACC15] px-3 py-1 text-xs font-black tracking-wider text-[#230B3F] uppercase">
            {PARTICIPANT_SEARCH_COPY.upcomingCardBadge}
          </span>
          <p className="mt-2.5 text-base leading-relaxed font-extrabold text-white sm:text-lg">
            {PARTICIPANT_SEARCH_COPY.upcomingCardText}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const PrizesSection: React.FC<{
  activeTab: DynamicTabKey;
  onTabChange: (tab: DynamicTabKey) => void;
}> = ({ activeTab, onTabChange }) => {
  return (
    <section
      id="premios"
      aria-labelledby="premios-heading"
      className="scroll-mt-16 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {/* 2. FECHA DEL SORTEO: Franja destacada arriba de las pestañas */}
        <div
          data-testid="draw-date-banner"
          className="mb-10 rounded-3xl border-2 border-[#FACC15] bg-gradient-to-br from-[#3B106C] via-[#4C1D95] to-[#28094B] p-6 text-center shadow-2xl sm:p-8"
        >
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-2xl bg-[#FACC15] px-4 py-1.5 text-xs font-black tracking-wider text-[#230B3F] uppercase sm:text-sm">
            <Calendar className="h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
            <span>Fecha del sorteo (según los comunicados de la organizadora)</span>
          </div>

          <p className="font-display mx-auto max-w-3xl text-xl leading-snug font-black text-white sm:text-2xl lg:text-3xl">
            {UNOFFICIAL_PAGE_COPY.drawDateBannerMain}
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={UNOFFICIAL_PAGE_COPY.officialYoutubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="draw-date-youtube-btn"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white bg-[#FACC15] px-7 py-3.5 text-base font-black text-[#230B3F] shadow-xl transition-transform duration-150 hover:bg-[#FDE047] active:scale-95 sm:px-9 sm:py-4 sm:text-lg"
            >
              <YouTubeIcon className="h-6 w-6 shrink-0" />
              <span>{UNOFFICIAL_PAGE_COPY.drawDateYoutubeButton}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed font-semibold text-[#F3E8FF] sm:text-base">
            {UNOFFICIAL_PAGE_COPY.drawDateSubnote}
          </p>
        </div>

        {/* Section Heading */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-2 flex items-center gap-3">
            <SnowmanOrnament className="h-12 w-12" loading="lazy" />
            <h2
              id="premios-heading"
              className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl"
            >
              Dinámicas y premios
            </h2>
            <ElfOrnament className="h-12 w-12" loading="lazy" />
          </div>
          <p className="text-sm font-bold text-[#E9D5FF] sm:text-base">
            Información recopilada según los comunicados de la organizadora
          </p>
        </div>

        {/* 1. SELECTOR DE PESTAÑAS: Dos pestañas grandes + pestaña pequeña "Dinámicas anteriores" */}
        <div className="mb-8 space-y-3" role="tablist" aria-label="Selector de dinámicas">
          {/* Two Large Primary Tabs */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'seven-cars'}
              data-testid="tab-seven-cars"
              onClick={() => onTabChange('seven-cars')}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-3xl border-2 px-6 py-5 text-center transition-all duration-150 ${
                activeTab === 'seven-cars'
                  ? 'border-white bg-[#FACC15] text-[#230B3F] shadow-2xl scale-[1.01]'
                  : 'border-[#E9D5FF]/35 bg-[#3B106C]/90 text-white hover:border-[#FACC15] hover:bg-[#4C1D95]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Car className="h-6 w-6 shrink-0 stroke-[2.5]" aria-hidden="true" />
                <span className="font-display text-xl font-black tracking-tight sm:text-2xl">
                  {DECEMBER_SEVEN_CARS_DYNAMIC.tabLabel}
                </span>
              </div>
              <span
                className={`text-xs font-extrabold sm:text-sm ${
                  activeTab === 'seven-cars' ? 'text-[#3B106C]' : 'text-[#FDE047]'
                }`}
              >
                Pagos del 1 al 7 de diciembre
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'flash-frontier'}
              data-testid="tab-flash-frontier"
              onClick={() => onTabChange('flash-frontier')}
              className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-3xl border-2 px-6 py-5 text-center transition-all duration-150 ${
                activeTab === 'flash-frontier'
                  ? 'border-white bg-[#FACC15] text-[#230B3F] shadow-2xl scale-[1.01]'
                  : 'border-[#E9D5FF]/35 bg-[#3B106C]/90 text-white hover:border-[#FACC15] hover:bg-[#4C1D95]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-6 w-6 shrink-0 stroke-[2.5]" aria-hidden="true" />
                <span className="font-display text-xl font-black tracking-tight sm:text-2xl">
                  {DECEMBER_FLASH_DYNAMIC.tabLabel}
                </span>
              </div>
              <span
                className={`text-xs font-extrabold sm:text-sm ${
                  activeTab === 'flash-frontier' ? 'text-[#3B106C]' : 'text-[#FDE047]'
                }`}
              >
                Solo martes 8 de diciembre (hasta 23:59)
              </span>
            </button>
          </div>

          {/* Smaller Secondary Tab: "Dinámicas anteriores" with "Finalizada" label */}
          <div className="flex justify-center pt-1">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'previous'}
              data-testid="tab-previous-dynamics"
              onClick={() => onTabChange('previous')}
              className={`inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border px-5 py-2.5 text-sm font-extrabold transition-all duration-150 ${
                activeTab === 'previous'
                  ? 'border-[#FACC15] bg-[#230B3F] text-[#FACC15] shadow-lg'
                  : 'border-[#E9D5FF]/30 bg-[#230B3F]/75 text-[#E9D5FF] hover:border-[#FACC15]/70 hover:text-white'
              }`}
            >
              <Archive className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dinámicas anteriores</span>
              <span className="rounded-lg bg-[#E9D5FF]/20 px-2 py-0.5 text-xs font-black tracking-wide text-[#FEF08A] uppercase">
                Finalizada
              </span>
            </button>
          </div>
        </div>

        {/* PANEL 1: "7 carros 0 km" */}
        {activeTab === 'seven-cars' && (
          <div role="tabpanel" data-testid="panel-seven-cars" className="space-y-6">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#FACC15]/60 bg-[#230B3F]/90 p-5 shadow-lg">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[#FACC15]" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-black text-[#FACC15] sm:text-xl">
                  7 carros 0 km año 2027 y premios adicionales
                </p>
                <p className="mt-1 text-base leading-relaxed font-bold text-white sm:text-lg">
                  {DECEMBER_SEVEN_CARS_DYNAMIC.paymentsWindow}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DECEMBER_SEVEN_CARS_DYNAMIC.prizes.map((prize) => (
                <PrizeCard key={prize.id} prize={prize} />
              ))}
            </div>

            <UpcomingSearchCard />
          </div>
        )}

        {/* PANEL 2: "Dinámica flash: Nissan Frontier" */}
        {activeTab === 'flash-frontier' && (
          <div role="tabpanel" data-testid="panel-flash-frontier" className="space-y-6">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#FACC15]/60 bg-[#230B3F]/90 p-5 shadow-lg">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[#FACC15]" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-black text-[#FACC15] sm:text-xl">
                  Dinámica flash: Nissan Frontier
                </p>
                <p className="mt-1 text-base leading-relaxed font-bold text-white sm:text-lg">
                  {DECEMBER_FLASH_DYNAMIC.paymentsWindow}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {DECEMBER_FLASH_DYNAMIC.prizes.map((prize) => (
                <PrizeCard key={prize.id} prize={prize} />
              ))}
            </div>

            <UpcomingSearchCard />
          </div>
        )}

        {/* PANEL 3: "Dinámicas anteriores" (Noviembre - Finalizada + Buscador actual) */}
        {activeTab === 'previous' && (
          <div role="tabpanel" data-testid="panel-previous-dynamics" className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9D5FF]/35 bg-[#230B3F]/90 p-5 shadow-lg">
              <div>
                <div className="mb-1.5 inline-flex items-center gap-2 rounded-xl bg-[#E9D5FF]/20 px-3 py-1 text-xs font-black tracking-wider text-[#FEF08A] uppercase">
                  <span>Finalizada</span>
                </div>
                <h3 className="font-display text-xl font-black text-white sm:text-2xl">
                  Dinámica de noviembre · 10 carros 0 km año 2027
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#E9D5FF]">
                  Archivo informativo de la dinámica anterior (según los comunicados de la organizadora).
                </p>
              </div>
            </div>

            {/* Buscador de la dinámica de noviembre */}
            <ParticipantSearchSection embedded />

            {/* Premios de la dinámica de noviembre */}
            <div>
              <h4 className="font-display mb-4 text-center text-xl font-black text-[#FACC15] sm:text-2xl">
                Premios de la dinámica de noviembre (Finalizada)
              </h4>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {NOVEMBER_PRIZES.map((prize) => (
                  <PrizeCard key={prize.id} prize={prize} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
