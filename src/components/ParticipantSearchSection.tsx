import React, { useState } from 'react';
import {
  Search,
  Ticket,
  Clock,
  AlertCircle,
  Loader2,
  Info,
  Calendar,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  ParticipantJsonRecord,
  TicketDetailEntry,
  PARTICIPANT_SEARCH_COPY,
  PARTICIPANT_DETAIL_COPY,
  normalizeParticipantSearchText,
  hasMinimumThreeLetters,
  getParticipantFileKey,
  filterAndSortParticipants,
  buildTicketDetailEntries,
  buildDayTicketSummaries,
  doesTicketTimeMatch,
  formatTime12h,
  formatDateWithWeekdayEs,
} from '../utils/raffleLogic';
import { TicketTimeSearchBox } from './TicketTimeSearchBox';

/**
 * In-memory cache of downloaded participant JSON files by key ('A'...'Z' | 'OTROS')
 * so each file is fetched at most once per session.
 */
const participantFileCache = new Map<string, ParticipantJsonRecord[]>();

/**
 * In-memory cache of downloaded detail JSON files by key ('A'...'Z' | 'OTROS')
 * so each /data/detalle/detalle_X.json file is fetched at most once per session.
 */
const detailFileCache = new Map<string, Record<string, number[]>>();

type SearchState =
  | { status: 'idle' }
  | { status: 'min_letters' }
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'results'; matches: ParticipantJsonRecord[]; normalizedQuery: string };

type DetailPanelState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; entries: TicketDetailEntry[] };

const ParticipantTicketDetailPanel: React.FC<{
  participantName: string;
  entries: TicketDetailEntry[];
}> = ({ participantName, entries }) => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [timeQuery, setTimeQuery] = useState<string>('');
  const [showOnlyMatches, setShowOnlyMatches] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const tableContainerId = `nov-table-${participantName.replace(/[^A-Z0-9]/gi, '_')}`;

  const daySummaries = buildDayTicketSummaries(entries);

  const filteredByDay =
    selectedDay === 'ALL'
      ? entries
      : entries.filter((entry) => entry.fecha === selectedDay);

  const cleanedTimeQuery = timeQuery.trim();
  const matchingTimeEntries = cleanedTimeQuery
    ? filteredByDay.filter((entry) => doesTicketTimeMatch(entry.hora, cleanedTimeQuery))
    : [];

  const tableEntries =
    showOnlyMatches && cleanedTimeQuery && matchingTimeEntries.length > 0
      ? matchingTimeEntries
      : filteredByDay;

  const pageSize = PARTICIPANT_DETAIL_COPY.pageSize;
  const totalPages = Math.max(1, Math.ceil(tableEntries.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const currentRows = tableEntries.slice(startIndex, startIndex + pageSize);

  const handleDayChange = (newDay: string) => {
    setSelectedDay(newDay);
    const nextList =
      newDay === 'ALL' ? entries : entries.filter((entry) => entry.fecha === newDay);
    if (cleanedTimeQuery) {
      const firstMatchIdx = nextList.findIndex((entry) =>
        doesTicketTimeMatch(entry.hora, cleanedTimeQuery)
      );
      if (firstMatchIdx >= 0) {
        setCurrentPage(Math.floor(firstMatchIdx / pageSize) + 1);
        return;
      }
    }
    setCurrentPage(1);
  };

  const handleTimeQueryChange = (newTime: string) => {
    setTimeQuery(newTime);
    const trimmed = newTime.trim();
    if (!trimmed) {
      setShowOnlyMatches(false);
      setCurrentPage(1);
      return;
    }
    const firstMatchIdx = filteredByDay.findIndex((entry) =>
      doesTicketTimeMatch(entry.hora, trimmed)
    );
    if (firstMatchIdx >= 0) {
      setCurrentPage(Math.floor(firstMatchIdx / pageSize) + 1);
    } else {
      setShowOnlyMatches(false);
    }
  };

  const handleJumpToTicket = (ticketNumero: number) => {
    const idx = tableEntries.findIndex((entry) => entry.numero === ticketNumero);
    if (idx >= 0) {
      setCurrentPage(Math.floor(idx / pageSize) + 1);
    }
    const el = document.getElementById(tableContainerId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-testid="participant-detail-panel"
      aria-label={`Detalle de tickets de ${participantName}`}
      className="mt-4 space-y-5 rounded-2xl border-2 border-[#DDD6FE] bg-[#F7F2FF] p-4 text-[#1E0B36] sm:p-5"
    >
      {/* Fixed warning text above the list */}
      <div className="flex items-start gap-3 rounded-xl border border-[#DDD6FE] bg-white p-4 text-base leading-relaxed font-semibold text-[#1E0B36]">
        <Info className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
        <p data-testid="detail-fixed-notice">{PARTICIPANT_DETAIL_COPY.fixedNotice}</p>
      </div>

      {/* 1. Resumen por día (clickeable) */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display flex items-center gap-2 text-xl font-black text-[#1E0B36]">
            <Calendar className="h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
            <span>
              Resumen por día ({daySummaries.length} {daySummaries.length === 1 ? 'día' : 'días'})
            </span>
          </h4>
          {selectedDay !== 'ALL' && (
            <button
              type="button"
              onClick={() => handleDayChange('ALL')}
              className="min-h-[44px] cursor-pointer rounded-xl px-2 text-base font-extrabold text-[#5B21B6] underline decoration-2 underline-offset-4"
            >
              Ver todos los días
            </button>
          )}
        </div>

        <p className="mb-2.5 text-sm font-semibold text-[#4A3566]">
          Toca un día para filtrar sus tickets:
        </p>

        <div
          data-testid="detail-day-summaries"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {daySummaries.map((day) => {
            const isSelected = selectedDay === day.fecha;
            return (
              <button
                key={day.fecha}
                type="button"
                data-testid="detail-day-summary-card"
                aria-pressed={isSelected}
                onClick={() => handleDayChange(isSelected ? 'ALL' : day.fecha)}
                className={`w-full cursor-pointer rounded-xl border-2 p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#5B21B6] bg-[#EFE5FF]'
                    : 'border-[#E9D5FF] bg-white hover:border-[#A78BFA]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    data-testid="day-summary-date"
                    className="font-display text-lg font-black text-[#1E0B36] tabular-nums"
                  >
                    {formatDateWithWeekdayEs(day.fecha)}
                  </span>
                  <span
                    data-testid="day-summary-count"
                    className="font-display text-base font-black text-[#5B21B6] tabular-nums whitespace-nowrap"
                  >
                    {day.count} {day.count === 1 ? 'ticket' : 'tickets'}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base font-semibold text-[#4A3566]">
                  <span>
                    Primero:{' '}
                    <strong
                      data-testid="day-summary-first-time"
                      className="font-extrabold text-[#1E0B36] tabular-nums"
                    >
                      {day.firstTime}
                    </strong>
                  </span>
                  <span>
                    Último:{' '}
                    <strong
                      data-testid="day-summary-last-time"
                      className="font-extrabold text-[#1E0B36] tabular-nums"
                    >
                      {day.lastTime}
                    </strong>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Filtros: Selector por día + Buscador dinámico de hora exacta */}
      <div className="space-y-4 rounded-2xl border border-[#DDD6FE] bg-white p-4 sm:p-5">
        <div>
          <label
            htmlFor={`day-filter-${participantName}`}
            className="mb-2 block text-base font-bold text-[#1E0B36]"
          >
            Filtrar por día
          </label>
          <select
            id={`day-filter-${participantName}`}
            data-testid="detail-day-select"
            value={selectedDay}
            onChange={(e) => handleDayChange(e.target.value)}
            className="min-h-[52px] w-full rounded-xl border-2 border-[#C4B5FD] bg-white px-4 py-3 text-base font-bold text-[#1E0B36] focus:border-[#5B21B6]"
          >
            <option value="ALL">
              Todos los días ({entries.length} {entries.length === 1 ? 'ticket' : 'tickets'})
            </option>
            {daySummaries.map((day) => (
              <option key={day.fecha} value={day.fecha}>
                {formatDateWithWeekdayEs(day.fecha)} ({day.count}{' '}
                {day.count === 1 ? 'ticket' : 'tickets'})
              </option>
            ))}
          </select>
        </div>

        <div className="border-t border-[#EDE9FE] pt-4">
          <TicketTimeSearchBox
            inputId={`time-search-${participantName}`}
            inputTestId="detail-time-input"
            statusTestId="detail-time-match-status"
            entriesInScope={filteredByDay}
            totalParticipantTickets={entries.length}
            timeQuery={timeQuery}
            onTimeQueryChange={handleTimeQueryChange}
            matchingEntries={matchingTimeEntries}
            showOnlyMatchesInTable={showOnlyMatches}
            onToggleShowOnlyMatches={() => {
              setShowOnlyMatches((prev) => !prev);
              setCurrentPage(1);
            }}
            onJumpToTicket={handleJumpToTicket}
          />
        </div>
      </div>

      {/* 3. Tabla de tickets (N°, Fecha, Hora) */}
      <div id={tableContainerId} className="scroll-mt-20">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-base font-semibold text-[#3B2654]">
          <span data-testid="detail-total-count">
            Total en tabla:{' '}
            <strong className="font-black text-[#1E0B36] tabular-nums">
              {tableEntries.length}
            </strong>{' '}
            {tableEntries.length === 1 ? 'ticket' : 'tickets'}
          </span>
          {tableEntries.length > 0 && (
            <span data-testid="detail-page-indicator" className="tabular-nums">
              {startIndex + 1}–{Math.min(startIndex + pageSize, tableEntries.length)} de{' '}
              {tableEntries.length} (Pág. {safePage} de {totalPages})
            </span>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-white">
          <div className="overflow-x-auto">
            <table
              data-testid="detail-tickets-table"
              className="w-full border-collapse text-left text-base"
            >
              <thead>
                <tr className="border-b-2 border-[#DDD6FE] bg-[#EFE5FF] text-base font-black text-[#1E0B36]">
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    N°
                  </th>
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    Fecha
                  </th>
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    Hora
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE9FE]">
                {currentRows.map((row) => {
                  const isHighlighted = doesTicketTimeMatch(row.hora, cleanedTimeQuery);
                  return (
                    <tr
                      key={row.numero}
                      data-testid="detail-ticket-row"
                      data-highlighted={isHighlighted ? 'true' : 'false'}
                      className={
                        isHighlighted
                          ? 'bg-[#FEF08A] font-black text-[#1E0B36]'
                          : 'odd:bg-white even:bg-[#FAF7FF] text-[#1E0B36]'
                      }
                    >
                      <td className="px-3 py-3 font-mono font-bold tabular-nums sm:px-4">
                        {row.numero}
                      </td>
                      <td className="px-3 py-3 font-semibold tabular-nums sm:px-4">{row.fecha}</td>
                      <td className="px-3 py-3 sm:px-4">
                        <div className="font-mono font-bold tabular-nums whitespace-nowrap">
                          {row.hora}
                          {isHighlighted && (
                            <span className="ml-2 font-sans text-sm font-black text-[#5B21B6]">
                              (Coincide)
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-semibold text-[#4A3566] tabular-nums whitespace-nowrap">
                          {formatTime12h(row.hora)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {totalPages > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-testid="detail-prev-page"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#5B21B6] bg-white px-5 py-3 text-base font-extrabold text-[#5B21B6] transition-colors hover:bg-[#F7F2FF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <span className="text-base font-bold text-[#1E0B36] tabular-nums">
              Página {safePage} de {totalPages}
            </span>

            <button
              type="button"
              data-testid="detail-next-page"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-5 py-3 text-base font-extrabold text-white transition-colors hover:bg-[#4C1D95] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const ParticipantSearchSection: React.FC<{ embedded?: boolean }> = ({
  embedded = true,
}) => {
  const [nameQuery, setNameQuery] = useState('');
  const [searchState, setSearchState] = useState<SearchState>({ status: 'idle' });
  const [openDetailsMap, setOpenDetailsMap] = useState<Record<string, DetailPanelState>>({});
  const [expandedNames, setExpandedNames] = useState<Record<string, boolean>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const normalized = normalizeParticipantSearchText(nameQuery);
    if (!hasMinimumThreeLetters(normalized)) {
      setSearchState({ status: 'min_letters' });
      return;
    }

    const fileKey = getParticipantFileKey(normalized);

    try {
      let records = participantFileCache.get(fileKey);

      if (!records) {
        setSearchState({ status: 'loading' });
        const response = await fetch(`/data/participantes_${fileKey}.json`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Formato de lista inválido');
        }
        records = data as ParticipantJsonRecord[];
        participantFileCache.set(fileKey, records);
      }

      const matches = filterAndSortParticipants(records, normalized);
      setExpandedNames({});
      setSearchState({
        status: 'results',
        matches,
        normalizedQuery: normalized,
      });
    } catch {
      setSearchState({ status: 'error' });
    }
  };

  const handleToggleTicketDetails = async (exactNombre: string) => {
    const currentlyExpanded = Boolean(expandedNames[exactNombre]);
    if (currentlyExpanded && openDetailsMap[exactNombre]?.status === 'loaded') {
      setExpandedNames((prev) => ({ ...prev, [exactNombre]: false }));
      return;
    }

    setExpandedNames((prev) => ({ ...prev, [exactNombre]: true }));

    if (openDetailsMap[exactNombre]?.status === 'loaded') {
      return;
    }

    const fileKey = getParticipantFileKey(exactNombre);

    try {
      let detailObject = detailFileCache.get(fileKey);

      if (!detailObject) {
        setOpenDetailsMap((prev) => ({
          ...prev,
          [exactNombre]: { status: 'loading' },
        }));

        const response = await fetch(`/data/detalle/detalle_${fileKey}.json`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          throw new Error('Formato de detalle inválido');
        }
        detailObject = data as Record<string, number[]>;
        detailFileCache.set(fileKey, detailObject);
      }

      const rawSeconds = detailObject[exactNombre];
      if (!Array.isArray(rawSeconds)) {
        throw new Error('No se encontró el detalle del participante');
      }

      const entries = buildTicketDetailEntries(rawSeconds);
      setOpenDetailsMap((prev) => ({
        ...prev,
        [exactNombre]: { status: 'loaded', entries },
      }));
    } catch {
      setOpenDetailsMap((prev) => ({
        ...prev,
        [exactNombre]: { status: 'error' },
      }));
    }
  };

  return (
    <div
      id="buscador-noviembre"
      className={embedded ? 'text-left' : 'mx-auto max-w-3xl text-left'}
    >
      <div className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-5 text-[#1E0B36] sm:p-6">
        <h4 className="font-display text-2xl font-black text-[#1E0B36]">
          Buscador de noviembre (Finalizada)
        </h4>
        <p className="mt-2 text-base leading-relaxed font-semibold text-[#4A3566]">
          {PARTICIPANT_SEARCH_COPY.helpText}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
          <label
            htmlFor="participant-name-input"
            className="block text-base font-bold text-[#1E0B36]"
          >
            Escribe tu nombre (lista de noviembre):
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="participant-name-input"
              data-testid="participant-name-input"
              type="text"
              autoComplete="off"
              value={nameQuery}
              onChange={(e) => setNameQuery(e.target.value)}
              placeholder="Ejemplo: MARIA PER"
              className="min-h-[52px] w-full flex-1 rounded-2xl border-2 border-[#A78BFA] bg-white px-4 py-3 text-lg font-bold text-[#1E0B36] placeholder-[#6B5A82] focus:border-[#5B21B6]"
            />
            <button
              type="submit"
              data-testid="participant-search-button"
              disabled={searchState.status === 'loading'}
              className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#5B21B6] px-7 py-3 text-lg font-black text-white transition-colors hover:bg-[#4C1D95] disabled:cursor-wait disabled:opacity-75 sm:w-auto sm:shrink-0"
            >
              {searchState.status === 'loading' ? (
                <Loader2 className="h-5 w-5 shrink-0 animate-spin stroke-[2.5]" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
              )}
              <span>Buscar</span>
            </button>
          </div>
        </form>

        {searchState.status !== 'idle' && (
          <div
            role="status"
            aria-live="polite"
            data-testid="participant-search-results"
            className="mt-5"
          >
            {searchState.status === 'min_letters' && (
              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#D97706] bg-[#FFFBEB] p-4 text-base font-bold text-[#1E0B36]">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                <p>{PARTICIPANT_SEARCH_COPY.minLettersError}</p>
              </div>
            )}

            {searchState.status === 'loading' && (
              <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-5 text-base font-bold text-[#1E0B36]">
                <Loader2 className="h-5 w-5 shrink-0 animate-spin text-[#5B21B6]" aria-hidden="true" />
                <p>Buscando coincidencias...</p>
              </div>
            )}

            {searchState.status === 'error' && (
              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-base font-bold text-[#1E0B36]">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <p>{PARTICIPANT_SEARCH_COPY.loadError}</p>
              </div>
            )}

            {searchState.status === 'results' && searchState.matches.length === 0 && (
              <div className="rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-4 text-base font-bold text-[#1E0B36]">
                <p>{PARTICIPANT_SEARCH_COPY.noMatches}</p>
              </div>
            )}

            {searchState.status === 'results' && searchState.matches.length > 0 && (
              <div className="space-y-4">
                {searchState.matches.map((item, idx) => {
                  const isExpanded = Boolean(expandedNames[item.nombre]);
                  const detailState = openDetailsMap[item.nombre];

                  return (
                    <div
                      key={`${item.nombre}-${idx}`}
                      data-testid="participant-result-item"
                      className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-4 text-[#1E0B36]"
                    >
                      <p
                        data-testid="participant-result-name"
                        className="font-display text-xl font-black text-[#1E0B36]"
                      >
                        {item.nombre}
                      </p>

                      <div className="mt-1.5 flex items-center gap-2 text-[#5B21B6]">
                        <Ticket className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                        <span
                          data-testid="participant-result-tickets"
                          className="font-display text-2xl font-black tabular-nums"
                        >
                          {item.tickets} {item.tickets === 1 ? 'ticket' : 'tickets'}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-base font-semibold text-[#4A3566]">
                        <Clock className="h-4 w-4 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                        <span>
                          Último ticket:{' '}
                          <strong
                            data-testid="participant-result-date"
                            className="font-bold text-[#1E0B36] tabular-nums"
                          >
                            {item.ultima_fecha}
                          </strong>
                        </span>
                      </div>

                      <div className="mt-3">
                        <button
                          type="button"
                          data-testid="view-all-tickets-button"
                          onClick={() => handleToggleTicketDetails(item.nombre)}
                          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-[#F7F2FF] px-5 py-3 text-base font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF] sm:w-auto"
                        >
                          <span>
                            {isExpanded && detailState?.status === 'loaded'
                              ? 'Ocultar mis tickets'
                              : 'Ver mis tickets'}
                          </span>
                          {isExpanded && detailState?.status === 'loaded' ? (
                            <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isExpanded && detailState && (
                        <div className="mt-3">
                          {detailState.status === 'loading' && (
                            <div
                              data-testid="detail-loading-indicator"
                              className="flex items-center justify-center gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-5 text-base font-bold text-[#1E0B36]"
                            >
                              <Loader2
                                className="h-5 w-5 shrink-0 animate-spin text-[#5B21B6]"
                                aria-hidden="true"
                              />
                              <span>Cargando tus tickets...</span>
                            </div>
                          )}

                          {detailState.status === 'error' && (
                            <div
                              data-testid="detail-error-message"
                              className="flex items-start gap-3 rounded-2xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-base font-bold text-[#1E0B36]"
                            >
                              <AlertCircle
                                className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                                aria-hidden="true"
                              />
                              <p>{PARTICIPANT_DETAIL_COPY.loadError}</p>
                            </div>
                          )}

                          {detailState.status === 'loaded' && (
                            <ParticipantTicketDetailPanel
                              participantName={item.nombre}
                              entries={detailState.entries}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <p
          data-testid="participant-fixed-disclaimer"
          className="mt-5 border-t border-[#EDE9FE] pt-4 text-base leading-relaxed font-semibold text-[#4A3566]"
        >
          {PARTICIPANT_SEARCH_COPY.fixedFooterDisclaimer}
        </p>
      </div>
    </div>
  );
};
