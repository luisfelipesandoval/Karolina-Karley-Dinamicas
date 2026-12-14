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
  Check,
  HelpCircle,
} from 'lucide-react';
import {
  DecemberDynamicId,
  DecemberParticipantJsonRecord,
  DecemberDetailRawEntry,
  DecemberTicketDetailEntry,
  DECEMBER_SEARCH_COPY,
  PARTICIPANT_DETAIL_COPY,
  normalizeParticipantSearchText,
  hasMinimumThreeLetters,
  getParticipantFileKey,
  filterAndSortDecemberParticipants,
  buildDecemberTicketDetailEntries,
  buildDayTicketSummaries,
  doesTicketTimeMatch,
  formatTime12h,
  formatDateWithWeekdayEs,
} from '../utils/raffleLogic';
import { TicketTimeSearchBox } from './TicketTimeSearchBox';

/**
 * In-memory caches keyed by `${dynamicId}:${fileKey}` so each JSON file
 * is downloaded at most once per session.
 */
const decemberParticipantCache = new Map<string, DecemberParticipantJsonRecord[]>();
const decemberDetailCache = new Map<string, Record<string, DecemberDetailRawEntry>>();

type SearchState =
  | { status: 'idle' }
  | { status: 'min_letters' }
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'results'; matches: DecemberParticipantJsonRecord[]; normalizedQuery: string };

type DetailPanelState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'loaded'; entries: DecemberTicketDetailEntry[] };

const DecemberTicketDetailPanel: React.FC<{
  dynamicId: DecemberDynamicId;
  participantName: string;
  entries: DecemberTicketDetailEntry[];
}> = ({ dynamicId, participantName, entries }) => {
  const [selectedDay, setSelectedDay] = useState<string>('ALL');
  const [timeQuery, setTimeQuery] = useState<string>('');
  const [showOnlyMatches, setShowOnlyMatches] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const tableContainerId = `dec-table-${dynamicId}-${participantName.replace(/[^A-Z0-9]/gi, '_')}`;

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
      data-testid={`december-detail-panel-${dynamicId}`}
      aria-label={`Detalle de tickets de ${participantName}`}
      className="mt-5 space-y-5 rounded-2xl border-2 border-[#DDD6FE] bg-[#F7F2FF] p-4 text-[#1E0B36] sm:p-6"
    >
      {/* Fixed warning notice */}
      <div className="flex items-start gap-3 rounded-xl border border-[#DDD6FE] bg-white p-4 text-base leading-relaxed font-semibold text-[#1E0B36]">
        <Info className="mt-1 h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
        <p data-testid="december-detail-fixed-notice">{PARTICIPANT_DETAIL_COPY.fixedNotice}</p>
      </div>

      {/* 1. Resumen por día (clickeable para filtrar rápido) */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display flex items-center gap-2 text-xl font-black text-[#1E0B36]">
            <Calendar className="h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
            <span>
              Resumen por día ({daySummaries.length}{' '}
              {daySummaries.length === 1 ? 'día' : 'días'})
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
          data-testid="december-day-summaries"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {daySummaries.map((day) => {
            const isSelected = selectedDay === day.fecha;
            return (
              <button
                key={day.fecha}
                type="button"
                data-testid="december-day-summary-card"
                aria-pressed={isSelected}
                onClick={() => handleDayChange(isSelected ? 'ALL' : day.fecha)}
                className={`w-full cursor-pointer rounded-xl border-2 p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-[#5B21B6] bg-[#EFE5FF]'
                    : 'border-[#E9D5FF] bg-white hover:border-[#A78BFA]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-black text-[#1E0B36] tabular-nums">
                    {formatDateWithWeekdayEs(day.fecha)}
                  </span>
                  <span className="font-display text-base font-black text-[#5B21B6] tabular-nums whitespace-nowrap">
                    {day.count} {day.count === 1 ? 'ticket' : 'tickets'}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base font-semibold text-[#4A3566]">
                  <span>
                    Primero:{' '}
                    <strong className="font-extrabold text-[#1E0B36] tabular-nums">
                      {day.firstTime}
                    </strong>
                  </span>
                  <span>
                    Último:{' '}
                    <strong className="font-extrabold text-[#1E0B36] tabular-nums">
                      {day.lastTime}
                    </strong>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Selector de día y buscador dinámico por hora exacta */}
      <div className="space-y-4 rounded-2xl border border-[#DDD6FE] bg-white p-4 sm:p-5">
        <div>
          <label
            htmlFor={`dec-day-filter-${dynamicId}-${participantName}`}
            className="mb-2 block text-base font-bold text-[#1E0B36]"
          >
            Filtrar por día
          </label>
          <select
            id={`dec-day-filter-${dynamicId}-${participantName}`}
            data-testid="december-detail-day-select"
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
            inputId={`dec-time-search-${dynamicId}-${participantName}`}
            inputTestId="december-detail-time-input"
            statusTestId="december-detail-time-status"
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

      {/* 3. Tabla con N°, fecha y hora (24 h y 12 h), y cuenta (paginada de 50 en 50) */}
      <div id={tableContainerId} className="scroll-mt-20">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-base font-semibold text-[#3B2654]">
          <span data-testid="december-detail-total-count">
            Total en tabla:{' '}
            <strong className="font-black text-[#1E0B36] tabular-nums">
              {tableEntries.length}
            </strong>{' '}
            {tableEntries.length === 1 ? 'ticket' : 'tickets'}
          </span>
          {tableEntries.length > 0 && (
            <span data-testid="december-detail-page-indicator" className="tabular-nums">
              {startIndex + 1}–{Math.min(startIndex + pageSize, tableEntries.length)} de{' '}
              {tableEntries.length} (Pág. {safePage} de {totalPages})
            </span>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-white">
          <div className="overflow-x-auto">
            <table
              data-testid="december-detail-table"
              className="w-full border-collapse text-left text-base"
            >
              <thead>
                <tr className="border-b-2 border-[#DDD6FE] bg-[#EFE5FF] text-base font-black text-[#1E0B36]">
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    N°
                  </th>
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    Fecha y hora
                  </th>
                  <th scope="col" className="px-3 py-3 sm:px-4">
                    Cuenta
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE9FE]">
                {currentRows.map((row) => {
                  const isHighlighted = doesTicketTimeMatch(row.hora, cleanedTimeQuery);
                  return (
                    <tr
                      key={row.numero}
                      data-testid="december-detail-row"
                      data-highlighted={isHighlighted ? 'true' : 'false'}
                      className={
                        isHighlighted
                          ? 'bg-[#FEF08A] font-black text-[#1E0B36]'
                          : 'odd:bg-white even:bg-[#FAF7FF] text-[#1E0B36]'
                      }
                    >
                      <td className="px-3 py-3 font-mono text-base font-bold tabular-nums sm:px-4">
                        {row.numero}
                      </td>
                      <td className="px-3 py-3 text-base sm:px-4">
                        <div className="font-mono font-bold tabular-nums whitespace-nowrap">
                          {row.fecha} {row.hora}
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
                      <td className="px-3 py-3 text-base font-semibold sm:px-4">{row.cuenta}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Paginación de 50 en 50 */}
        {totalPages > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-testid="december-detail-prev-page"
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
              data-testid="december-detail-next-page"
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

interface ListState {
  nameQuery: string;
  searchState: SearchState;
  openDetailsMap: Record<string, DetailPanelState>;
  expandedNames: Record<string, boolean>;
}

const createInitialListState = (): ListState => ({
  nameQuery: '',
  searchState: { status: 'idle' },
  openDetailsMap: {},
  expandedNames: {},
});

export const DecemberDynamicSearch: React.FC = () => {
  const [activeDynamic, setActiveDynamic] = useState<DecemberDynamicId>('7-carros');
  const [listStates, setListStates] = useState<Record<DecemberDynamicId, ListState>>({
    '7-carros': createInitialListState(),
    'flash-frontier': createInitialListState(),
  });
  const [showNameHelp, setShowNameHelp] = useState(false);
  const [showImportantNote, setShowImportantNote] = useState(false);

  const currentState = listStates[activeDynamic];
  const fixedRangeNotice = DECEMBER_SEARCH_COPY.fixedNoticeByDynamic[activeDynamic];
  const inputId = 'december-search-input';

  const updateCurrentList = (updater: (prev: ListState) => ListState) => {
    const targetDynamic = activeDynamic;
    setListStates((prevAll) => ({
      ...prevAll,
      [targetDynamic]: updater(prevAll[targetDynamic]),
    }));
  };

  const handleSelectList = (nextDynamic: DecemberDynamicId) => {
    if (nextDynamic === activeDynamic) return;
    setActiveDynamic(nextDynamic);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetDynamic = activeDynamic;
    const rawQuery = listStates[targetDynamic].nameQuery;

    const normalized = normalizeParticipantSearchText(rawQuery);
    if (!hasMinimumThreeLetters(normalized)) {
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          searchState: { status: 'min_letters' },
        },
      }));
      return;
    }

    const fileKey = getParticipantFileKey(normalized);
    const cacheKey = `${targetDynamic}:${fileKey}`;

    try {
      let records = decemberParticipantCache.get(cacheKey);

      if (!records) {
        setListStates((prevAll) => ({
          ...prevAll,
          [targetDynamic]: {
            ...prevAll[targetDynamic],
            searchState: { status: 'loading' },
          },
        }));
        const response = await fetch(`/data/${targetDynamic}/participantes_${fileKey}.json`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Formato de lista inválido');
        }
        records = data as DecemberParticipantJsonRecord[];
        decemberParticipantCache.set(cacheKey, records);
      }

      const matches = filterAndSortDecemberParticipants(records, normalized);
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          expandedNames: {},
          searchState: {
            status: 'results',
            matches,
            normalizedQuery: normalized,
          },
        },
      }));
    } catch {
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          searchState: { status: 'error' },
        },
      }));
    }
  };

  const handleToggleTicketDetails = async (exactNombre: string) => {
    const targetDynamic = activeDynamic;
    const targetState = listStates[targetDynamic];
    const currentlyExpanded = Boolean(targetState.expandedNames[exactNombre]);

    if (currentlyExpanded && targetState.openDetailsMap[exactNombre]?.status === 'loaded') {
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          expandedNames: {
            ...prevAll[targetDynamic].expandedNames,
            [exactNombre]: false,
          },
        },
      }));
      return;
    }

    setListStates((prevAll) => ({
      ...prevAll,
      [targetDynamic]: {
        ...prevAll[targetDynamic],
        expandedNames: {
          ...prevAll[targetDynamic].expandedNames,
          [exactNombre]: true,
        },
      },
    }));

    if (targetState.openDetailsMap[exactNombre]?.status === 'loaded') {
      return;
    }

    const fileKey = getParticipantFileKey(exactNombre);
    const cacheKey = `${targetDynamic}:${fileKey}`;

    try {
      let detailObject = decemberDetailCache.get(cacheKey);

      if (!detailObject) {
        setListStates((prevAll) => ({
          ...prevAll,
          [targetDynamic]: {
            ...prevAll[targetDynamic],
            openDetailsMap: {
              ...prevAll[targetDynamic].openDetailsMap,
              [exactNombre]: { status: 'loading' },
            },
          },
        }));

        const response = await fetch(`/data/${targetDynamic}/detalle/detalle_${fileKey}.json`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          throw new Error('Formato de detalle inválido');
        }
        detailObject = data as Record<string, DecemberDetailRawEntry>;
        decemberDetailCache.set(cacheKey, detailObject);
      }

      const rawEntry = detailObject[exactNombre];
      if (!rawEntry || typeof rawEntry !== 'object') {
        throw new Error('No se encontró el detalle del participante');
      }

      const entries = buildDecemberTicketDetailEntries(rawEntry, targetDynamic);
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          openDetailsMap: {
            ...prevAll[targetDynamic].openDetailsMap,
            [exactNombre]: { status: 'loaded', entries },
          },
        },
      }));
    } catch {
      setListStates((prevAll) => ({
        ...prevAll,
        [targetDynamic]: {
          ...prevAll[targetDynamic],
          openDetailsMap: {
            ...prevAll[targetDynamic].openDetailsMap,
            [exactNombre]: { status: 'error' },
          },
        },
      }));
    }
  };

  const activeListLabel = activeDynamic === '7-carros' ? '7 carros' : 'Flash Nissan Frontier';

  return (
    <section
      id="buscador"
      aria-labelledby="busca-tu-nombre-heading"
      data-testid={`december-search-${activeDynamic}`}
      className="scroll-mt-16 px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-3xl rounded-3xl border-2 border-[#DDD6FE] bg-white p-5 shadow-md sm:p-8">
        {/* Heading */}
        <h2
          id="busca-tu-nombre-heading"
          className="font-display text-[28px] leading-tight font-black tracking-tight text-[#1E0B36] sm:text-[32px]"
        >
          Busca tu nombre
        </h2>

        {/* Selector de lista: Dos botones grandes, solo una elegida a la vez */}
        <div className="mt-5">
          <p className="mb-2.5 text-lg font-bold text-[#3B2654]">
            1. Elige la lista que quieres revisar:
          </p>
          <div
            role="group"
            aria-label="Elegir lista del sorteo"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <button
              type="button"
              data-testid="select-list-7-carros"
              aria-pressed={activeDynamic === '7-carros'}
              onClick={() => handleSelectList('7-carros')}
              className={`flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 px-5 py-3.5 text-lg font-black transition-colors ${
                activeDynamic === '7-carros'
                  ? 'border-[#5B21B6] bg-[#5B21B6] text-white shadow-sm'
                  : 'border-[#C4B5FD] bg-[#F7F2FF] text-[#1E0B36] hover:border-[#5B21B6] hover:bg-[#EFE5FF]'
              }`}
            >
              {activeDynamic === '7-carros' && (
                <Check className="h-5 w-5 shrink-0 stroke-[3]" aria-hidden="true" />
              )}
              <span>7 carros</span>
            </button>

            <button
              type="button"
              data-testid="select-list-flash-frontier"
              aria-pressed={activeDynamic === 'flash-frontier'}
              onClick={() => handleSelectList('flash-frontier')}
              className={`flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-2 px-5 py-3.5 text-lg font-black transition-colors ${
                activeDynamic === 'flash-frontier'
                  ? 'border-[#5B21B6] bg-[#5B21B6] text-white shadow-sm'
                  : 'border-[#C4B5FD] bg-[#F7F2FF] text-[#1E0B36] hover:border-[#5B21B6] hover:bg-[#EFE5FF]'
              }`}
            >
              {activeDynamic === 'flash-frontier' && (
                <Check className="h-5 w-5 shrink-0 stroke-[3]" aria-hidden="true" />
              )}
              <span>Flash Nissan Frontier</span>
            </button>
          </div>

          {/* Highlighted selected list info + fixed date range notice */}
          <div
            data-testid={`december-fixed-range-${activeDynamic}`}
            className="mt-4 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] px-4 py-3.5 text-base leading-relaxed text-[#1E0B36]"
          >
            <p className="font-extrabold text-[#5B21B6]">
              Lista seleccionada: {activeListLabel}
            </p>
            <p className="mt-1 font-semibold text-[#1E0B36]">{fixedRangeNotice}</p>
          </div>
        </div>

        {/* Search form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor={inputId}
              className="mb-2 block text-lg font-bold text-[#1E0B36]"
            >
              2. Escribe tu nombre:
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id={inputId}
                data-testid={`december-name-input-${activeDynamic}`}
                type="text"
                autoComplete="off"
                value={currentState.nameQuery}
                onChange={(e) =>
                  updateCurrentList((prev) => ({ ...prev, nameQuery: e.target.value }))
                }
                placeholder="Ejemplo: MARIA PER"
                className="min-h-[56px] w-full flex-1 rounded-2xl border-2 border-[#A78BFA] bg-white px-4 py-3.5 text-lg font-bold text-[#1E0B36] placeholder-[#6B5A82] transition-colors focus:border-[#5B21B6]"
              />
              <button
                type="submit"
                data-testid={`december-search-button-${activeDynamic}`}
                disabled={currentState.searchState.status === 'loading'}
                className="inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#5B21B6] px-8 py-3.5 text-lg font-black text-white shadow-sm transition-colors hover:bg-[#4C1D95] active:scale-[0.99] disabled:cursor-wait disabled:opacity-75 sm:w-auto sm:shrink-0"
              >
                {currentState.searchState.status === 'loading' ? (
                  <Loader2 className="h-5 w-5 shrink-0 animate-spin stroke-[2.5]" aria-hidden="true" />
                ) : (
                  <Search className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                )}
                <span>Buscar</span>
              </button>
            </div>
          </div>
        </form>

        {/* Single collapsible link: ¿Cómo escribo mi nombre? */}
        <div className="mt-4">
          <button
            type="button"
            data-testid="toggle-name-help"
            aria-expanded={showNameHelp}
            onClick={() => setShowNameHelp((prev) => !prev)}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl px-2 py-2 text-lg font-bold text-[#5B21B6] underline decoration-2 underline-offset-4 transition-colors hover:text-[#3B0764]"
          >
            <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>¿Cómo escribo mi nombre?</span>
            {showNameHelp ? (
              <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
          </button>

          {showNameHelp && (
            <div
              data-testid="name-help-panel"
              className="mt-2 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-4 text-lg leading-relaxed text-[#1E0B36] sm:p-5"
            >
              <ol className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5B21B6] text-base font-black text-white tabular-nums">
                    1
                  </span>
                  <p>
                    Mira tu comprobante de Yape y ubica el nombre del titular de la cuenta.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5B21B6] text-base font-black text-white tabular-nums">
                    2
                  </span>
                  <p>
                    Escribe tu primer nombre y las 3 primeras letras de tu apellido. Ejemplo:{' '}
                    <strong className="font-black text-[#5B21B6]">MARIA PER</strong>.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5B21B6] text-base font-black text-white tabular-nums">
                    3
                  </span>
                  <p>
                    Si pagaste desde otro banco, prueba primero con tus apellidos. Ejemplo:{' '}
                    <strong className="font-black text-[#5B21B6]">VERGARAY MAM</strong>.
                  </p>
                </li>
              </ol>
            </div>
          )}
        </div>

        {/* Results & Status */}
        {currentState.searchState.status !== 'idle' && (
          <div
            role="status"
            aria-live="polite"
            data-testid={`december-results-${activeDynamic}`}
            className="mt-6"
          >
            {currentState.searchState.status === 'min_letters' && (
              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#D97706] bg-[#FFFBEB] p-4 text-lg font-bold text-[#1E0B36]">
                <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#B45309]" aria-hidden="true" />
                <p>{DECEMBER_SEARCH_COPY.minLettersError}</p>
              </div>
            )}

            {currentState.searchState.status === 'loading' && (
              <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-6 text-lg font-bold text-[#1E0B36]">
                <Loader2 className="h-6 w-6 shrink-0 animate-spin text-[#5B21B6]" aria-hidden="true" />
                <p>Buscando coincidencias...</p>
              </div>
            )}

            {currentState.searchState.status === 'error' && (
              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-lg font-bold text-[#1E0B36]">
                <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#B91C1C]" aria-hidden="true" />
                <p>{DECEMBER_SEARCH_COPY.loadError}</p>
              </div>
            )}

            {currentState.searchState.status === 'results' &&
              currentState.searchState.matches.length === 0 && (
                <div className="rounded-2xl border-2 border-[#DDD6FE] bg-[#F7F2FF] p-5 text-lg leading-relaxed font-bold text-[#1E0B36]">
                  <p>{DECEMBER_SEARCH_COPY.noMatches}</p>
                </div>
              )}

            {currentState.searchState.status === 'results' &&
              currentState.searchState.matches.length > 0 && (
                <div className="space-y-4">
                  {currentState.searchState.matches.map((item, idx) => {
                    const isExpanded = Boolean(currentState.expandedNames[item.nombre]);
                    const detailState = currentState.openDetailsMap[item.nombre];

                    return (
                      <article
                        key={`${item.nombre}-${idx}`}
                        data-testid={`december-result-item-${activeDynamic}`}
                        className="rounded-2xl border-2 border-[#DDD6FE] bg-white p-5 text-[#1E0B36] shadow-sm"
                      >
                        {/* Top: Name */}
                        <h3
                          data-testid="december-result-name"
                          className="font-display text-2xl font-black tracking-wide text-[#1E0B36]"
                        >
                          {item.nombre}
                        </h3>

                        {/* Big bold ticket count */}
                        <div className="mt-2 flex items-center gap-2.5 text-[#5B21B6]">
                          <Ticket className="h-6 w-6 shrink-0 stroke-[2.5]" aria-hidden="true" />
                          <span
                            data-testid="december-result-tickets"
                            className="font-display text-2xl font-black tabular-nums sm:text-3xl"
                          >
                            {item.tickets} {item.tickets === 1 ? 'ticket' : 'tickets'}
                          </span>
                        </div>

                        {/* Account breakdown */}
                        <p
                          data-testid="december-result-breakdown"
                          className="mt-3 text-base leading-relaxed font-semibold text-[#3B2654]"
                        >
                          En {DECEMBER_SEARCH_COPY.account2Label}:{' '}
                          <strong className="font-black text-[#1E0B36] tabular-nums">
                            {item.tickets_cuenta2}
                          </strong>{' '}
                          · En {DECEMBER_SEARCH_COPY.account1Label}:{' '}
                          <strong className="font-black text-[#1E0B36] tabular-nums">
                            {item.tickets_cuenta1}
                          </strong>
                        </p>

                        {/* First and last dates */}
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-base font-semibold text-[#4A3566]">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                            <span>
                              Primero:{' '}
                              <strong className="font-bold text-[#1E0B36] tabular-nums">
                                {item.primera_fecha}
                              </strong>
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                            <span>
                              Último:{' '}
                              <strong className="font-bold text-[#1E0B36] tabular-nums">
                                {item.ultima_fecha}
                              </strong>
                            </span>
                          </span>
                        </div>

                        {/* Large button: Ver mis tickets */}
                        <div className="mt-4">
                          <button
                            type="button"
                            data-testid={`december-view-tickets-btn-${activeDynamic}`}
                            aria-expanded={isExpanded && detailState?.status === 'loaded'}
                            onClick={() => handleToggleTicketDetails(item.nombre)}
                            className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#5B21B6] bg-[#F7F2FF] px-5 py-3 text-lg font-black text-[#5B21B6] transition-colors hover:bg-[#EFE5FF] sm:w-auto"
                          >
                            <span>
                              {isExpanded && detailState?.status === 'loaded'
                                ? 'Ocultar mis tickets'
                                : 'Ver mis tickets'}
                            </span>
                            {isExpanded && detailState?.status === 'loaded' ? (
                              <ChevronUp className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
                            ) : (
                              <ChevronDown
                                className="h-5 w-5 shrink-0 stroke-[2.5]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>

                        {/* Expanded Detail Panel */}
                        {isExpanded && detailState && (
                          <div className="mt-3">
                            {detailState.status === 'loading' && (
                              <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-5 text-lg font-bold text-[#1E0B36]">
                                <Loader2
                                  className="h-5 w-5 shrink-0 animate-spin text-[#5B21B6]"
                                  aria-hidden="true"
                                />
                                <span>Cargando tus tickets...</span>
                              </div>
                            )}

                            {detailState.status === 'error' && (
                              <div className="flex items-start gap-3 rounded-2xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-4 text-base font-bold text-[#1E0B36]">
                                <AlertCircle
                                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]"
                                  aria-hidden="true"
                                />
                                <p>{DECEMBER_SEARCH_COPY.detailLoadError}</p>
                              </div>
                            )}

                            {detailState.status === 'loaded' && (
                              <DecemberTicketDetailPanel
                                dynamicId={activeDynamic}
                                participantName={item.nombre}
                                entries={detailState.entries}
                              />
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
          </div>
        )}

        {/* Short summary line + "Importante" collapsible */}
        <div className="mt-6 border-t border-[#EDE9FE] pt-5">
          <p className="text-base leading-relaxed font-semibold text-[#3B2654]">
            Tu nombre puede aparecer recortado. Compara la fecha y la hora con tu comprobante.
          </p>

          <button
            type="button"
            data-testid="toggle-important-note"
            aria-expanded={showImportantNote}
            onClick={() => setShowImportantNote((prev) => !prev)}
            className="mt-2 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl px-2 py-2 text-lg font-bold text-[#5B21B6] underline decoration-2 underline-offset-4 transition-colors hover:text-[#3B0764]"
          >
            <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Importante</span>
            {showImportantNote ? (
              <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
          </button>

          {showImportantNote && (
            <div
              data-testid={`december-footer-disclaimer-${activeDynamic}`}
              className="mt-2 rounded-2xl border border-[#DDD6FE] bg-[#F7F2FF] p-4 text-base leading-relaxed font-semibold text-[#1E0B36]"
            >
              <p>{DECEMBER_SEARCH_COPY.fixedFooterDisclaimer}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
