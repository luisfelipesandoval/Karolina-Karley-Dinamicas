/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Calendar,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Archive,
} from 'lucide-react';
import { ChristmasFestiveStrip } from './components/ChristmasDecorations';
import { DecemberDynamicSearch } from './components/DecemberDynamicSearch';
import { PrizesSection, PrizeCard } from './components/PrizesSection';
import {
  HowToParticipateSection,
  ScamAlertSection,
} from './components/VerificationSection';
import { OfficialSocialLinksGrid } from './components/OfficialSocialLinks';
import { ParticipantSearchSection } from './components/ParticipantSearchSection';
import {
  NOVEMBER_PRIZES,
  UNOFFICIAL_PAGE_COPY,
} from './utils/raffleLogic';

const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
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

export default function App() {
  const [showFullUnofficialNotice, setShowFullUnofficialNotice] = useState(false);
  const [showDrawDetails, setShowDrawDetails] = useState(false);
  const [showPreviousDynamics, setShowPreviousDynamics] = useState(false);
  const [showNovemberPrizes, setShowNovemberPrizes] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F2FF] text-[#1E0B36]">
      {/* 1. FRANJA DELGADA DE UNA LÍNEA: Aviso de página no oficial + "Más información" */}
      <div
        role="region"
        aria-label="Aviso de página no oficial"
        className="sticky top-0 z-40 w-full border-b border-[#DDD6FE] bg-[#EFE5FF] text-[#1E0B36] shadow-xs"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-1 sm:px-6">
          <p className="text-[13px] leading-snug font-bold text-[#1E0B36] sm:text-base">
            Página no oficial, creada por un clipero
          </p>
          <button
            type="button"
            data-testid="toggle-unofficial-notice"
            aria-expanded={showFullUnofficialNotice}
            onClick={() => setShowFullUnofficialNotice((prev) => !prev)}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-lg px-1.5 text-[13px] font-extrabold text-[#5B21B6] underline decoration-2 underline-offset-4 hover:text-[#3B0764] whitespace-nowrap sm:px-2 sm:text-base"
          >
            <span>{showFullUnofficialNotice ? 'Cerrar' : 'Más información'}</span>
          </button>
        </div>

        {showFullUnofficialNotice && (
          <div
            data-testid="full-unofficial-notice-panel"
            className="border-t border-[#DDD6FE] bg-white px-4 py-4 sm:px-6"
          >
            <div className="mx-auto max-w-4xl text-base leading-relaxed font-semibold text-[#1E0B36]">
              <p>{UNOFFICIAL_PAGE_COPY.topFixedBanner}</p>
            </div>
          </div>
        )}
      </div>

      {/* Sutil acento navideño (sin nieve animada que distraiga o tape texto) */}
      <ChristmasFestiveStrip />

      <main className="pb-12">
        {/* 2. CABECERA CORTA: Título breve en grande + tarjeta destacada de la fecha + botón grande YouTube */}
        <header
          id="inicio"
          className="px-4 pt-7 pb-4 sm:px-6 sm:pt-10 sm:pb-6"
        >
          <div className="mx-auto max-w-3xl space-y-5">
            <div>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-[32px] leading-[1.12] font-black tracking-tight text-[#1E0B36] sm:text-5xl"
              >
                Sorteo Navideño
              </h1>
              <p className="mt-2 text-lg leading-relaxed font-semibold text-[#4A3566]">
                {UNOFFICIAL_PAGE_COPY.heroSubtitle}
              </p>
            </div>

            {/* Tarjeta destacada con la fecha y botón grande de YouTube */}
            <div
              data-testid="draw-date-banner"
              className="rounded-3xl border-2 border-[#5B21B6] bg-white p-5 shadow-md sm:p-7"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE5FF] text-[#5B21B6]">
                  <Calendar className="h-6 w-6 stroke-[2.3]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-2xl leading-snug font-black text-[#1E0B36] sm:text-[28px]">
                    Sorteo: lunes 14 de diciembre, 3:00 p.m.
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#4A3566]">
                    Ambas dinámicas · Con presencia de notario
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={UNOFFICIAL_PAGE_COPY.officialYoutubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="draw-date-youtube-btn"
                  className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-[#5B21B6] px-4 py-3.5 text-center text-lg font-black text-white shadow-sm transition-colors hover:bg-[#4C1D95] whitespace-nowrap sm:w-auto sm:px-8"
                >
                  <YouTubeIcon className="h-6 w-6 shrink-0" />
                  <span>Ver en vivo en YouTube</span>
                  <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  data-testid="toggle-draw-details"
                  aria-expanded={showDrawDetails}
                  onClick={() => setShowDrawDetails((prev) => !prev)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-1 py-1 text-base font-bold text-[#5B21B6] underline decoration-2 underline-offset-4 hover:text-[#3B0764]"
                >
                  <span>
                    {showDrawDetails ? 'Ocultar detalle' : '¿Y si no puedo ver el en vivo?'}
                  </span>
                  {showDrawDetails ? (
                    <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>

                {showDrawDetails && (
                  <p
                    data-testid="draw-details-panel"
                    className="mt-2 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-4 text-base leading-relaxed font-semibold text-[#1E0B36]"
                  >
                    {UNOFFICIAL_PAGE_COPY.drawDateSubnote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* 3. EL BUSCADOR (principal, antes que los premios) */}
        <DecemberDynamicSearch />

        {/* 4. PREMIOS */}
        <PrizesSection />

        {/* 5. CÓMO PARTICIPAR Y VERIFICAR (3 pasos + tarjeta de Yape + desplegables) */}
        <HowToParticipateSection />

        {/* 6. CUIDADO CON LAS ESTAFAS (3 frases cortas + "Ver toda la información") */}
        <ScamAlertSection />

        {/* 7. CANALES OFICIALES (Botones grandes para TikTok y YouTube) */}
        <section
          id="canales"
          aria-labelledby="canales-heading"
          data-testid="official-channels-section"
          className="scroll-mt-16 px-4 py-8 sm:px-6"
        >
          <div className="mx-auto max-w-4xl">
            <h2
              id="canales-heading"
              className="font-display text-[28px] leading-tight font-black tracking-tight text-[#1E0B36] sm:text-[32px]"
            >
              Canales oficiales
            </h2>
            <p className="mt-1.5 mb-5 text-lg font-semibold text-[#4A3566]">
              Según los comunicados de la organizadora. Verifica siempre aquí antes de depositar.
            </p>
            <OfficialSocialLinksGrid />
          </div>
        </section>
      </main>

      {/* 8. PIE DE PÁGINA: "Creada por" + enlace pequeño "Dinámicas anteriores" */}
      <footer className="border-t-2 border-[#DDD6FE] bg-white px-4 py-10 text-[#1E0B36] sm:px-6">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Creada por */}
          <div className="rounded-3xl border border-[#DDD6FE] bg-[#F7F2FF] p-6 text-center sm:p-7">
            <p className="font-display text-xl font-black text-[#1E0B36]">
              {UNOFFICIAL_PAGE_COPY.footerCreatorDisclaimer}
            </p>
            <p className="mt-2 text-lg font-semibold text-[#4A3566]">
              ¡Te deseamos una Feliz Navidad y mucha suerte en el sorteo!
            </p>
            <div className="mt-4 flex justify-center">
              <a
                href={UNOFFICIAL_PAGE_COPY.creatorTiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-white px-6 py-3 text-lg font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF]"
              >
                <span>{UNOFFICIAL_PAGE_COPY.creatorTiktokButtonText}</span>
                <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Enlace pequeño a "Dinámicas anteriores" (no como pestaña principal) */}
          <div className="text-center">
            <button
              type="button"
              data-testid="toggle-previous-dynamics"
              aria-expanded={showPreviousDynamics}
              onClick={() => setShowPreviousDynamics((prev) => !prev)}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-base font-extrabold text-[#5B21B6] underline decoration-2 underline-offset-4 hover:text-[#3B0764]"
            >
              <Archive className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {showPreviousDynamics
                  ? 'Ocultar dinámicas anteriores'
                  : 'Dinámicas anteriores (Noviembre · Finalizada)'}
              </span>
              {showPreviousDynamics ? (
                <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Archivo desplegable de Noviembre (Finalizada) */}
          {showPreviousDynamics && (
            <div
              data-testid="panel-previous-dynamics"
              className="space-y-6 rounded-3xl border-2 border-[#DDD6FE] bg-[#F7F2FF] p-4 sm:p-6"
            >
              <div>
                <p className="text-base font-extrabold text-[#5B21B6]">Finalizada</p>
                <h3 className="font-display mt-1 text-2xl font-black text-[#1E0B36]">
                  Dinámica de noviembre · 10 carros 0 km año 2027
                </h3>
                <p className="mt-1 text-base font-semibold text-[#4A3566]">
                  Archivo informativo de la dinámica anterior (según los comunicados de la organizadora).
                </p>
              </div>

              {/* Buscador intacto de noviembre (/data/participantes_X.json y /data/detalle/detalle_X.json) */}
              <ParticipantSearchSection embedded />

              {/* Premios de noviembre en desplegable */}
              <div>
                <button
                  type="button"
                  data-testid="toggle-november-prizes"
                  aria-expanded={showNovemberPrizes}
                  onClick={() => setShowNovemberPrizes((prev) => !prev)}
                  className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-white px-5 py-3 text-lg font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF] sm:w-auto"
                >
                  <span>
                    {showNovemberPrizes
                      ? 'Ocultar premios de noviembre'
                      : 'Ver premios de noviembre'}
                  </span>
                  {showNovemberPrizes ? (
                    <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                  )}
                </button>

                {showNovemberPrizes && (
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {NOVEMBER_PRIZES.map((prize) => (
                      <PrizeCard key={prize.id} prize={prize} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
