import React, { useState } from 'react';
import {
  Smartphone,
  Camera,
  Tv,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Send,
  FileCheck2,
} from 'lucide-react';
import { OFFICIAL_RAFFLE_DATA, UNOFFICIAL_PAGE_COPY } from '../utils/raffleLogic';

/**
 * Section 5: "Cómo participar y verificar"
 * - 3 clear steps with icons and short text
 * - Large, clear Yape card (no copy button)
 * - Tap-to-open collapsible panels preserving "Revisa la lista antes de reclamar",
 *   Telegram number, "Según los comunicados de la organizadora", legal details,
 *   and "Cómo verificar tú mismo".
 */
export const HowToParticipateSection: React.FC = () => {
  const [showCheckList, setShowCheckList] = useState(false);
  const [showLegalAndVerify, setShowLegalAndVerify] = useState(false);

  const steps = [
    {
      number: '1',
      title: 'Revisa el Yape en los canales oficiales',
      description: 'Compara el número y el nombre antes de depositar.',
      icon: <Smartphone className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />,
    },
    {
      number: '2',
      title: 'Guarda tu captura de pago',
      description: 'Conserva la fecha y hora exactas con segundos.',
      icon: <Camera className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />,
    },
    {
      number: '3',
      title: 'Mira el sorteo en vivo',
      description: 'Lunes 14 de diciembre a las 3:00 p.m. por YouTube.',
      icon: <Tv className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />,
    },
  ];

  return (
    <section
      id="como-participar"
      aria-labelledby="como-participar-heading"
      className="scroll-mt-16 px-4 py-8 sm:px-6"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h2
            id="como-participar-heading"
            className="font-display text-[28px] leading-tight font-black tracking-tight text-[#1E0B36] sm:text-[32px]"
          >
            Cómo participar y verificar
          </h2>
          <p className="mt-1.5 text-lg font-semibold text-[#4A3566]">
            Según los comunicados de la organizadora.
          </p>
        </div>

        {/* 3 Clear Steps */}
        <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex items-start gap-4 rounded-2xl border-2 border-[#DDD6FE] bg-white p-5 shadow-sm lg:flex-col"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EFE5FF] text-[#5B21B6]">
                {step.icon}
              </div>
              <div>
                <h3 className="font-display text-xl leading-snug font-black text-[#1E0B36]">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-1 text-lg leading-relaxed font-medium text-[#3B2654]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Large, clear Yape Card (no copy button) */}
        <div
          data-testid="yape-card"
          className="rounded-3xl border-2 border-[#5B21B6] bg-white p-6 text-center shadow-md sm:p-8"
        >
          <p className="text-lg font-extrabold text-[#5B21B6]">
            {UNOFFICIAL_PAGE_COPY.yapeCardLabel}
          </p>

          <p
            data-testid="yape-number-display"
            className="font-display mt-3 text-4xl font-black tracking-wider text-[#1E0B36] tabular-nums sm:text-5xl"
          >
            {OFFICIAL_RAFFLE_DATA.yapeNumberFormatted}
          </p>

          <p
            data-testid="yape-company-display"
            className="mt-2 text-xl font-black text-[#3B0764] sm:text-2xl"
          >
            {OFFICIAL_RAFFLE_DATA.companyName}
          </p>

          <p className="mx-auto mt-4 max-w-xl rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] px-4 py-3 text-lg font-bold text-[#1E0B36]">
            {UNOFFICIAL_PAGE_COPY.yapeVerificationNote}
          </p>
        </div>

        {/* Collapsible secondary details so all original content stays accessible */}
        <div className="space-y-3">
          {/* Collapsible 1: Revisa la lista antes de reclamar + Telegram */}
          <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white">
            <button
              type="button"
              data-testid="toggle-check-list-info"
              aria-expanded={showCheckList}
              onClick={() => setShowCheckList((prev) => !prev)}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-lg font-black text-[#1E0B36] transition-colors hover:bg-[#FAF7FF]"
            >
              <span className="flex items-center gap-3">
                <ClipboardCheck className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>{UNOFFICIAL_PAGE_COPY.checkListHeading}</span>
              </span>
              {showCheckList ? (
                <ChevronUp className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
              )}
            </button>

            {showCheckList && (
              <div
                data-testid="check-list-body-panel"
                className="space-y-4 border-t border-[#EDE9FE] px-5 pt-4 pb-5 text-lg leading-relaxed text-[#1E0B36]"
              >
                <p data-testid="check-list-body" className="font-medium">
                  {UNOFFICIAL_PAGE_COPY.checkListBody}
                </p>

                <div className="flex items-start gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-4">
                  <Send className="mt-1 h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                  <div>
                    <p className="text-base font-bold text-[#4A3566]">
                      Telegram oficial (según los comunicados · solo mensajes directos)
                    </p>
                    <p
                      data-testid="telegram-number-display"
                      className="font-display mt-0.5 text-2xl font-black text-[#1E0B36] tabular-nums"
                    >
                      {OFFICIAL_RAFFLE_DATA.telegramNumberFormatted}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Collapsible 2: Información legal y cómo verificar tú mismo */}
          <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white">
            <button
              type="button"
              data-testid="toggle-legal-verify-info"
              aria-expanded={showLegalAndVerify}
              onClick={() => setShowLegalAndVerify((prev) => !prev)}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-lg font-black text-[#1E0B36] transition-colors hover:bg-[#FAF7FF]"
            >
              <span className="flex items-center gap-3">
                <FileCheck2 className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                <span>Información legal y pasos para verificar tú mismo</span>
              </span>
              {showLegalAndVerify ? (
                <ChevronUp className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-6 w-6 shrink-0 text-[#5B21B6]" aria-hidden="true" />
              )}
            </button>

            {showLegalAndVerify && (
              <div
                data-testid="legal-verify-panel"
                className="space-y-6 border-t border-[#EDE9FE] px-5 pt-5 pb-6 text-lg leading-relaxed text-[#1E0B36]"
              >
                <div>
                  <h3 className="font-display mb-3 text-xl font-black text-[#5B21B6]">
                    Según los comunicados de la organizadora
                  </h3>
                  <ul className="list-disc space-y-2 pl-6 font-medium text-[#1E0B36]">
                    {UNOFFICIAL_PAGE_COPY.accordingToAnnouncementCards.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display mb-3 text-xl font-black text-[#5B21B6]">
                    Cómo verificar tú mismo
                  </h3>
                  <ol className="list-decimal space-y-2 pl-6 font-medium text-[#1E0B36]">
                    {UNOFFICIAL_PAGE_COPY.howToVerifySteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>

                <p className="rounded-xl border border-[#DDD6FE] bg-[#F7F2FF] p-4 text-base font-bold text-[#1E0B36]">
                  {UNOFFICIAL_PAGE_COPY.legalPaymentDisclaimer}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Section 6: "Cuidado con las estafas"
 * - Short alert box with 3 short sentences
 * - Button "Ver toda la información" opening the full current scam warning text
 */
export const ScamAlertSection: React.FC = () => {
  const [showFullScamInfo, setShowFullScamInfo] = useState(false);

  return (
    <section
      id="estafas"
      aria-labelledby="estafas-heading"
      className="scroll-mt-16 px-4 py-8 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <div
          data-testid="scam-alert-box"
          className="rounded-3xl border-2 border-[#B45309] bg-[#FFFBEB] p-6 text-[#1E0B36] shadow-md sm:p-8"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#92400E]">
              <AlertTriangle className="h-7 w-7 stroke-[2.4]" aria-hidden="true" />
            </div>
            <h2
              id="estafas-heading"
              className="font-display text-[28px] leading-tight font-black tracking-tight text-[#1E0B36] sm:text-[32px]"
            >
              Cuidado con las estafas
            </h2>
          </div>

          {/* 3 short sentences */}
          <ul className="mt-5 space-y-3 text-lg leading-relaxed font-semibold text-[#1E0B36]">
            <li>
              1. Solo hay un Yape oficial ({OFFICIAL_RAFFLE_DATA.yapeNumberFormatted}) y un Telegram oficial ({OFFICIAL_RAFFLE_DATA.telegramNumberFormatted}).
            </li>
            <li>
              2. Nadie te pide dinero por otro número ni vende celulares o laptops.
            </li>
            <li>
              3. Verifica siempre el nombre y el número antes de enviar dinero.
            </li>
          </ul>

          <button
            type="button"
            data-testid="toggle-scam-full-info"
            aria-expanded={showFullScamInfo}
            onClick={() => setShowFullScamInfo((prev) => !prev)}
            className="mt-5 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#92400E] bg-white px-5 py-3 text-lg font-black text-[#92400E] transition-colors hover:bg-[#FEF3C7] sm:w-auto"
          >
            <span>{showFullScamInfo ? 'Ocultar información' : 'Ver toda la información'}</span>
            {showFullScamInfo ? (
              <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
            )}
          </button>

          {showFullScamInfo && (
            <div
              data-testid="scam-full-info-panel"
              className="mt-5 rounded-2xl border border-[#F59E0B] bg-white p-5 text-lg leading-relaxed font-medium text-[#1E0B36]"
            >
              <p>{UNOFFICIAL_PAGE_COPY.verificationAlertBox}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
