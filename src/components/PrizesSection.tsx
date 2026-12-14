import React, { useState } from 'react';
import {
  Car,
  Truck,
  Smartphone,
  Laptop,
  Zap,
  Gamepad2,
  Banknote,
  Gift,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  DECEMBER_SEVEN_CARS_DYNAMIC,
  DECEMBER_FLASH_DYNAMIC,
  PrizeCategory,
  PrizeItem,
} from '../utils/raffleLogic';

const CleanPrizeIcon: React.FC<{ category: PrizeCategory; className?: string }> = ({
  category,
  className = 'h-10 w-10 stroke-[1.9]',
}) => {
  switch (category) {
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'pickup':
      return <Truck className={className} aria-hidden="true" />;
    case 'phone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={className} aria-hidden="true" />;
    case 'scooter':
      return <Zap className={className} aria-hidden="true" />;
    case 'console':
      return <Gamepad2 className={className} aria-hidden="true" />;
    case 'cash':
      return <Banknote className={className} aria-hidden="true" />;
    case 'basket':
      return <Gift className={className} aria-hidden="true" />;
  }
};

export const PrizeCard: React.FC<{ prize: PrizeItem }> = ({ prize }) => {
  const [imageError, setImageError] = useState(false);

  const hasImage = Boolean(prize.imageUrl) && !imageError;

  if (!hasImage) {
    return (
      <article className="flex items-center gap-4 rounded-2xl border border-[#DDD6FE] bg-[#FAF7FF] p-4 text-[#1E0B36]">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#EFE5FF] text-[#5B21B6]">
          <CleanPrizeIcon category={prize.category} className="h-8 w-8 stroke-[2]" />
        </div>
        <div className="min-w-0">
          <h4 className="font-display text-lg leading-snug font-black text-[#1E0B36]">
            {prize.title}
          </h4>
          {prize.colorTag && (
            <p className="mt-0.5 text-base font-semibold text-[#4A3566]">{prize.colorTag}</p>
          )}
        </div>
      </article>
    );
  }

  if (prize.category === 'car') {
    return (
      <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DDD6FE] bg-gradient-to-b from-white to-[#F7F2FF] p-4 text-[#1E0B36]">
        <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center">
          <img
            src={prize.imageUrl}
            alt={prize.altText}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-contain mix-blend-multiply brightness-[1.08] contrast-[1.06]"
          />
        </div>
        <div className="mt-2 text-center">
          {prize.isReferential && (
            <p className="mb-1 text-sm font-semibold text-[#4A3566]">Imagen referencial</p>
          )}
          <h4 className="font-display text-lg leading-snug font-black text-[#1E0B36]">
            {prize.title}
          </h4>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DDD6FE] bg-[#F3E8FF] text-[#1E0B36]">
      <div className="aspect-[16/10] w-full overflow-hidden">
        <img
          src={prize.imageUrl}
          alt={prize.altText}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-4 text-center">
        {prize.isReferential && (
          <p className="mb-1 text-sm font-semibold text-[#4A3566]">Imagen referencial</p>
        )}
        <h4 className="font-display text-lg leading-snug font-black text-[#1E0B36]">
          {prize.title}
        </h4>
      </div>
    </article>
  );
};

export const PrizesSection: React.FC = () => {
  const [showAllSevenCars, setShowAllSevenCars] = useState(false);
  const [showAllFlash, setShowAllFlash] = useState(false);

  return (
    <section
      id="premios"
      aria-labelledby="premios-heading"
      className="scroll-mt-16 px-4 py-8 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <h2
            id="premios-heading"
            className="font-display text-[28px] leading-tight font-black tracking-tight text-[#1E0B36] sm:text-[32px]"
          >
            Premios
          </h2>
          <p className="mt-1.5 text-lg font-semibold text-[#4A3566]">
            Según los comunicados de la organizadora.
          </p>
        </div>

        {/* Two large summary cards (single column on mobile, 2 columns on desktop) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          {/* Card 1: 7 carros */}
          <article
            data-testid="prizes-card-seven-cars"
            className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-md sm:p-7"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE5FF] text-[#5B21B6]">
                <Car className="h-7 w-7 stroke-[2.2]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight font-black text-[#1E0B36]">
                  {DECEMBER_SEVEN_CARS_DYNAMIC.tabLabel}
                </h3>
                <p className="mt-1 text-base font-bold text-[#5B21B6]">
                  Pagos del 1 al 7 de diciembre de 2026
                </p>
              </div>
            </div>

            {/* 4 highlighted prizes */}
            <ul className="mt-5 space-y-3 text-lg leading-snug font-semibold text-[#1E0B36]">
              <li className="flex items-start gap-3">
                <Car className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>7 carros 0 km año 2027</strong> (2 Jeep Compass, 1 VW T-Cross y 4 VW Tera)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Smartphone className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>3 iPhone 18 Pro Max</strong> de 256 GB
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Gamepad2 className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>5 PlayStation 5 Pro</strong> con GTA 6
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Banknote className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>70 premios en efectivo</strong> de S/ 1,000, S/ 800, S/ 500 y S/ 400
                </span>
              </li>
            </ul>

            <button
              type="button"
              data-testid="toggle-prizes-seven-cars"
              aria-expanded={showAllSevenCars}
              onClick={() => setShowAllSevenCars((prev) => !prev)}
              className="mt-6 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-[#F7F2FF] px-5 py-3 text-lg font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF]"
            >
              <span>{showAllSevenCars ? 'Ocultar premios' : 'Ver todos los premios'}</span>
              {showAllSevenCars ? (
                <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              )}
            </button>

            {showAllSevenCars && (
              <div
                data-testid="all-prizes-seven-cars"
                className="mt-5 space-y-4 border-t border-[#EDE9FE] pt-5"
              >
                <p className="text-base font-semibold text-[#4A3566]">
                  {DECEMBER_SEVEN_CARS_DYNAMIC.paymentsWindow}
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {DECEMBER_SEVEN_CARS_DYNAMIC.prizes.map((prize) => (
                    <PrizeCard key={prize.id} prize={prize} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Card 2: Flash Nissan Frontier */}
          <article
            data-testid="prizes-card-flash-frontier"
            className="rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-md sm:p-7"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE5FF] text-[#5B21B6]">
                <Truck className="h-7 w-7 stroke-[2.2]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl leading-tight font-black text-[#1E0B36]">
                  Flash Nissan Frontier
                </h3>
                <p className="mt-1 text-base font-bold text-[#5B21B6]">
                  Solo martes 8 de diciembre (hasta 23:59)
                </p>
              </div>
            </div>

            {/* 4 highlighted prizes */}
            <ul className="mt-5 space-y-3 text-lg leading-snug font-semibold text-[#1E0B36]">
              <li className="flex items-start gap-3">
                <Truck className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>1 camioneta Nissan Frontier</strong> 4x2 blanca
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Laptop className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>10 laptops Acer</strong>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>7 scooters eléctricos Xiaomi</strong> (6 Pro y 6 Max)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Banknote className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>
                  <strong>95 premios en efectivo</strong> de S/ 1,000, S/ 600 y S/ 500
                </span>
              </li>
            </ul>

            <button
              type="button"
              data-testid="toggle-prizes-flash-frontier"
              aria-expanded={showAllFlash}
              onClick={() => setShowAllFlash((prev) => !prev)}
              className="mt-6 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-[#F7F2FF] px-5 py-3 text-lg font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF]"
            >
              <span>{showAllFlash ? 'Ocultar premios' : 'Ver todos los premios'}</span>
              {showAllFlash ? (
                <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              )}
            </button>

            {showAllFlash && (
              <div
                data-testid="all-prizes-flash-frontier"
                className="mt-5 space-y-4 border-t border-[#EDE9FE] pt-5"
              >
                <p className="text-base font-semibold text-[#4A3566]">
                  {DECEMBER_FLASH_DYNAMIC.paymentsWindow}
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {DECEMBER_FLASH_DYNAMIC.prizes.map((prize) => (
                    <PrizeCard key={prize.id} prize={prize} />
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};
