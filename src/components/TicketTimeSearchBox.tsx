import React, { useMemo, useState } from 'react';
import {
  Clock,
  CheckCircle2,
  X,
  Building2,
  Calendar,
  Hash,
  ArrowDown,
  Filter,
  Sparkles,
} from 'lucide-react';
import {
  TicketDetailEntry,
  parseFlexibleTimeQuery,
  formatTime12h,
  formatHour12hShort,
  formatDateWithWeekdayEs,
  findClosestTicketsByTime,
} from '../utils/raffleLogic';

export type RichTicketEntry = TicketDetailEntry & {
  cuenta?: string;
};

interface TicketTimeSearchBoxProps<T extends RichTicketEntry> {
  inputId: string;
  inputTestId: string;
  statusTestId: string;
  entriesInScope: ReadonlyArray<T>;
  totalParticipantTickets: number;
  timeQuery: string;
  onTimeQueryChange: (nextTime: string) => void;
  matchingEntries: ReadonlyArray<T>;
  showOnlyMatchesInTable: boolean;
  onToggleShowOnlyMatches: () => void;
  onJumpToTicket: (ticketNumero: number) => void;
}

export function TicketTimeSearchBox<T extends RichTicketEntry>({
  inputId,
  inputTestId,
  statusTestId,
  entriesInScope,
  totalParticipantTickets,
  timeQuery,
  onTimeQueryChange,
  matchingEntries,
  showOnlyMatchesInTable,
  onToggleShowOnlyMatches,
  onJumpToTicket,
}: TicketTimeSearchBoxProps<T>) {
  const [showAllMatchCards, setShowAllMatchCards] = useState(false);

  const cleanedQuery = timeQuery.trim();
  const parsed = useMemo(() => parseFlexibleTimeQuery(cleanedQuery), [cleanedQuery]);

  const selectedHourStr =
    parsed.isStructured && parsed.hour !== undefined
      ? String(parsed.hour).padStart(2, '0')
      : '';
  const selectedMinuteStr =
    parsed.isStructured && parsed.minute !== undefined
      ? String(parsed.minute).padStart(2, '0')
      : '';
  const selectedSecondStr =
    parsed.isStructured && parsed.second !== undefined
      ? String(parsed.second).padStart(2, '0')
      : '';

  // Compute day-order index (e.g., "Ticket 3 de 12 en ese día") for every entry in scope
  const dayPositionMap = useMemo(() => {
    const countsByDay = new Map<string, number>();
    const posByNumero = new Map<number, { indexInDay: number; totalInDay: number }>();

    for (const e of entriesInScope) {
      countsByDay.set(e.fecha, (countsByDay.get(e.fecha) ?? 0) + 1);
    }
    const seenByDay = new Map<string, number>();
    for (const e of entriesInScope) {
      const nextPos = (seenByDay.get(e.fecha) ?? 0) + 1;
      seenByDay.set(e.fecha, nextPos);
      posByNumero.set(e.numero, {
        indexInDay: nextPos,
        totalInDay: countsByDay.get(e.fecha) ?? nextPos,
      });
    }
    return posByNumero;
  }, [entriesInScope]);

  // Dynamic counts by hour, minute (for chosen hour), and second (for chosen hour:minute)
  const hourCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of entriesInScope) {
      const hh = e.hora.slice(0, 2);
      map.set(hh, (map.get(hh) ?? 0) + 1);
    }
    return map;
  }, [entriesInScope]);

  const minuteCountsForHour = useMemo(() => {
    const map = new Map<string, number>();
    if (!selectedHourStr) return map;
    for (const e of entriesInScope) {
      if (e.hora.slice(0, 2) === selectedHourStr) {
        const mm = e.hora.slice(3, 5);
        map.set(mm, (map.get(mm) ?? 0) + 1);
      }
    }
    return map;
  }, [entriesInScope, selectedHourStr]);

  const secondCountsForHourMin = useMemo(() => {
    const map = new Map<string, number>();
    if (!selectedHourStr || !selectedMinuteStr) return map;
    for (const e of entriesInScope) {
      if (e.hora.slice(0, 2) === selectedHourStr && e.hora.slice(3, 5) === selectedMinuteStr) {
        const ss = e.hora.slice(6, 8);
        map.set(ss, (map.get(ss) ?? 0) + 1);
      }
    }
    return map;
  }, [entriesInScope, selectedHourStr, selectedMinuteStr]);

  const hoursWithTickets = useMemo(
    () => Array.from(hourCounts.keys()).sort(),
    [hourCounts]
  );
  const allHours = useMemo(
    () => Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0')),
    []
  );
  const hoursWithoutTickets = useMemo(
    () => allHours.filter((hh) => !hourCounts.has(hh)),
    [allHours, hourCounts]
  );

  const minutesWithTickets = useMemo(
    () => Array.from(minuteCountsForHour.keys()).sort(),
    [minuteCountsForHour]
  );
  const allSixty = useMemo(
    () => Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0')),
    []
  );
  const minutesWithoutTickets = useMemo(
    () => allSixty.filter((mm) => !minuteCountsForHour.has(mm)),
    [allSixty, minuteCountsForHour]
  );

  const secondsWithTickets = useMemo(
    () => Array.from(secondCountsForHourMin.keys()).sort(),
    [secondCountsForHourMin]
  );
  const secondsWithoutTickets = useMemo(
    () => allSixty.filter((ss) => !secondCountsForHourMin.has(ss)),
    [allSixty, secondCountsForHourMin]
  );

  const closestMatches = useMemo(() => {
    if (!cleanedQuery || matchingEntries.length > 0) return [];
    return findClosestTicketsByTime(entriesInScope, cleanedQuery, 3, 1800);
  }, [cleanedQuery, matchingEntries.length, entriesInScope]);

  const handleSelectHour = (hh: string) => {
    setShowAllMatchCards(false);
    if (!hh) {
      onTimeQueryChange('');
      return;
    }
    onTimeQueryChange(`${hh}:`);
  };

  const handleSelectMinute = (mm: string) => {
    setShowAllMatchCards(false);
    if (!selectedHourStr) return;
    if (!mm) {
      onTimeQueryChange(`${selectedHourStr}:`);
      return;
    }
    onTimeQueryChange(`${selectedHourStr}:${mm}`);
  };

  const handleSelectSecond = (ss: string) => {
    setShowAllMatchCards(false);
    if (!selectedHourStr || !selectedMinuteStr) return;
    if (!ss) {
      onTimeQueryChange(`${selectedHourStr}:${selectedMinuteStr}`);
      return;
    }
    onTimeQueryChange(`${selectedHourStr}:${selectedMinuteStr}:${ss}`);
  };

  const visibleMatches = showAllMatchCards ? matchingEntries : matchingEntries.slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Direct smart input */}
      <div>
        <label htmlFor={inputId} className="mb-2 block text-base font-bold text-[#1E0B36]">
          Buscar por hora exacta (como sale en tu comprobante)
        </label>

        <div className="flex items-stretch gap-2">
          <div className="relative flex-1">
            <input
              id={inputId}
              data-testid={inputTestId}
              type="text"
              inputMode="text"
              autoComplete="off"
              value={timeQuery}
              onChange={(e) => {
                setShowAllMatchCards(false);
                onTimeQueryChange(e.target.value);
              }}
              placeholder="Ej: 21:17:08, 211708 o 9:17 pm"
              className="min-h-[52px] w-full rounded-xl border-2 border-[#A78BFA] bg-white px-4 py-3 text-base font-bold text-[#1E0B36] tabular-nums placeholder-[#6B5A82] focus:border-[#5B21B6]"
            />
          </div>

          {cleanedQuery && (
            <button
              type="button"
              data-testid={`${inputTestId}-clear`}
              onClick={() => {
                setShowAllMatchCards(false);
                onTimeQueryChange('');
              }}
              className="inline-flex min-h-[52px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#C4B5FD] bg-[#F7F2FF] px-4 text-base font-extrabold text-[#5B21B6] transition-colors hover:bg-[#EFE5FF]"
            >
              <X className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Borrar</span>
            </button>
          )}
        </div>

        <p className="mt-1.5 text-sm font-semibold text-[#4A3566]">
          Acepta 24 h (21:17:08), solo números (211708), o a. m. / p. m. (9:17 pm).
        </p>

        {cleanedQuery && parsed.convertedFrom12h && (
          <p
            data-testid={`${inputTestId}-converted-hint`}
            className="mt-1.5 text-sm font-extrabold text-[#5B21B6] tabular-nums"
          >
            Hora interpretada en formato 24 h: {parsed.normalized24h.replace(/:$/, '')}
          </p>
        )}
      </div>

      {/* Dynamic 3-step Hora / Minuto / Segundo pickers synced with text input */}
      <div className="rounded-xl border border-[#DDD6FE] bg-[#FAF7FF] p-3.5">
        <p className="mb-2.5 text-sm font-extrabold text-[#3B2654]">
          O elige paso a paso (muestra las horas donde tienes tickets):
        </p>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {/* Hora */}
          <div>
            <label
              htmlFor={`${inputId}-hour`}
              className="mb-1 block text-sm font-bold text-[#1E0B36]"
            >
              Hora
            </label>
            <select
              id={`${inputId}-hour`}
              data-testid={`${inputTestId}-hour-select`}
              value={selectedHourStr}
              onChange={(e) => handleSelectHour(e.target.value)}
              className="min-h-[52px] w-full rounded-xl border-2 border-[#C4B5FD] bg-white px-3 py-2.5 text-base font-bold text-[#1E0B36] focus:border-[#5B21B6]"
            >
              <option value="">Todas ({entriesInScope.length})</option>
              {hoursWithTickets.length > 0 && (
                <optgroup label="Horas con tickets">
                  {hoursWithTickets.map((hh) => {
                    const count = hourCounts.get(hh) ?? 0;
                    const hNum = Number(hh);
                    return (
                      <option key={`with-${hh}`} value={hh}>
                        {hh} h ({formatHour12hShort(hNum)}) · {count}
                      </option>
                    );
                  })}
                </optgroup>
              )}
              {hoursWithoutTickets.length > 0 && (
                <optgroup label="Otras horas">
                  {hoursWithoutTickets.map((hh) => {
                    const hNum = Number(hh);
                    return (
                      <option key={`other-${hh}`} value={hh}>
                        {hh} h ({formatHour12hShort(hNum)})
                      </option>
                    );
                  })}
                </optgroup>
              )}
            </select>
          </div>

          {/* Minuto */}
          <div>
            <label
              htmlFor={`${inputId}-minute`}
              className="mb-1 block text-sm font-bold text-[#1E0B36]"
            >
              Minuto
            </label>
            <select
              id={`${inputId}-minute`}
              data-testid={`${inputTestId}-minute-select`}
              value={selectedMinuteStr}
              disabled={!selectedHourStr}
              onChange={(e) => handleSelectMinute(e.target.value)}
              className="min-h-[52px] w-full rounded-xl border-2 border-[#C4B5FD] bg-white px-3 py-2.5 text-base font-bold text-[#1E0B36] focus:border-[#5B21B6] disabled:cursor-not-allowed disabled:bg-[#F3EEF9] disabled:text-[#6B5A82]"
            >
              <option value="">
                {selectedHourStr ? 'Cualquier minuto' : 'Elige hora primero'}
              </option>
              {minutesWithTickets.length > 0 && (
                <optgroup label="Minutos con tickets">
                  {minutesWithTickets.map((mm) => {
                    const count = minuteCountsForHour.get(mm) ?? 0;
                    return (
                      <option key={`m-with-${mm}`} value={mm}>
                        :{mm} · {count} {count === 1 ? 'ticket' : 'tickets'}
                      </option>
                    );
                  })}
                </optgroup>
              )}
              {selectedHourStr && (
                <optgroup label="Otros minutos">
                  {minutesWithoutTickets.map((mm) => (
                    <option key={`m-other-${mm}`} value={mm}>
                      :{mm}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>

          {/* Segundo */}
          <div>
            <label
              htmlFor={`${inputId}-second`}
              className="mb-1 block text-sm font-bold text-[#1E0B36]"
            >
              Segundo (opcional)
            </label>
            <select
              id={`${inputId}-second`}
              data-testid={`${inputTestId}-second-select`}
              value={selectedSecondStr}
              disabled={!selectedHourStr || !selectedMinuteStr}
              onChange={(e) => handleSelectSecond(e.target.value)}
              className="min-h-[52px] w-full rounded-xl border-2 border-[#C4B5FD] bg-white px-3 py-2.5 text-base font-bold text-[#1E0B36] focus:border-[#5B21B6] disabled:cursor-not-allowed disabled:bg-[#F3EEF9] disabled:text-[#6B5A82]"
            >
              <option value="">
                {selectedMinuteStr ? 'Cualquier segundo' : 'Elige minuto'}
              </option>
              {secondsWithTickets.length > 0 && (
                <optgroup label="Segundos con tickets">
                  {secondsWithTickets.map((ss) => {
                    const count = secondCountsForHourMin.get(ss) ?? 0;
                    return (
                      <option key={`s-with-${ss}`} value={ss}>
                        :{ss} s · {count} {count === 1 ? 'ticket' : 'tickets'}
                      </option>
                    );
                  })}
                </optgroup>
              )}
              {selectedMinuteStr && (
                <optgroup label="Otros segundos">
                  {secondsWithoutTickets.map((ss) => (
                    <option key={`s-other-${ss}`} value={ss}>
                      :{ss} s
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Rich Match Results Panel */}
      {cleanedQuery && (
        <div data-testid={statusTestId} className="space-y-3">
          {matchingEntries.length > 0 ? (
            <div className="space-y-3 rounded-2xl border-2 border-[#CA8A04] bg-[#FEFCE8] p-4 text-[#1E0B36]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#854D0E]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-black text-[#1E0B36]">
                      {matchingEntries.length === 1
                        ? '1 ticket coincide con tu búsqueda'
                        : `${matchingEntries.length} tickets coinciden con tu búsqueda`}
                    </p>
                    <p className="text-sm font-semibold text-[#4A3566]">
                      Compara la fecha, la hora exacta y la cuenta con tu comprobante.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid={`${inputTestId}-toggle-only-matches`}
                  onClick={onToggleShowOnlyMatches}
                  className={`inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-2 text-base font-extrabold transition-colors ${
                    showOnlyMatchesInTable
                      ? 'border-[#5B21B6] bg-[#5B21B6] text-white'
                      : 'border-[#5B21B6] bg-white text-[#5B21B6] hover:bg-[#F7F2FF]'
                  }`}
                >
                  <Filter className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {showOnlyMatchesInTable
                      ? 'Mostrando solo coincidencias'
                      : 'Ver solo coincidencias en tabla'}
                  </span>
                </button>
              </div>

              {/* Detailed cards for every matching ticket */}
              <div className="space-y-2.5">
                {visibleMatches.map((entry) => {
                  const dayPos = dayPositionMap.get(entry.numero);
                  return (
                    <div
                      key={entry.numero}
                      data-testid="time-match-detail-card"
                      className="rounded-xl border border-[#EAB308] bg-white p-4 text-[#1E0B36] shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Hash className="h-5 w-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
                          <span className="font-display text-lg font-black text-[#5B21B6] tabular-nums">
                            Ticket N° {entry.numero}
                          </span>
                          <span className="text-sm font-semibold text-[#4A3566] tabular-nums">
                            de {totalParticipantTickets}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => onJumpToTicket(entry.numero)}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#5B21B6] bg-[#F7F2FF] px-3.5 py-1.5 text-sm font-extrabold text-[#5B21B6] hover:bg-[#EFE5FF]"
                        >
                          <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Ir en tabla</span>
                        </button>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2 text-base sm:grid-cols-2">
                        <div className="flex items-start gap-2">
                          <Calendar
                            className="mt-1 h-4 w-4 shrink-0 text-[#5B21B6]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#4A3566]">
                              Fecha
                            </span>
                            <strong className="font-extrabold text-[#1E0B36] tabular-nums">
                              {formatDateWithWeekdayEs(entry.fecha)}
                            </strong>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Clock
                            className="mt-1 h-4 w-4 shrink-0 text-[#5B21B6]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#4A3566]">
                              Hora (24 h · 12 h)
                            </span>
                            <strong className="font-mono font-black text-[#1E0B36] tabular-nums">
                              {entry.hora}
                            </strong>{' '}
                            <span className="text-sm font-bold text-[#5B21B6] tabular-nums">
                              ({formatTime12h(entry.hora)})
                            </span>
                          </div>
                        </div>

                        {entry.cuenta && (
                          <div className="flex items-start gap-2">
                            <Building2
                              className="mt-1 h-4 w-4 shrink-0 text-[#5B21B6]"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block text-sm font-semibold text-[#4A3566]">
                                Cuenta registrada
                              </span>
                              <strong className="font-extrabold text-[#1E0B36]">
                                {entry.cuenta}
                              </strong>
                            </div>
                          </div>
                        )}

                        {dayPos && (
                          <div className="flex items-start gap-2">
                            <Sparkles
                              className="mt-1 h-4 w-4 shrink-0 text-[#5B21B6]"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="block text-sm font-semibold text-[#4A3566]">
                                Orden en ese día
                              </span>
                              <strong className="font-extrabold text-[#1E0B36] tabular-nums">
                                Ticket {dayPos.indexInDay} de {dayPos.totalInDay}
                              </strong>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {matchingEntries.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllMatchCards((prev) => !prev)}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-xl border-2 border-[#5B21B6] bg-white px-4 py-2 text-base font-extrabold text-[#5B21B6] hover:bg-[#F7F2FF]"
                >
                  {showAllMatchCards
                    ? 'Ver menos tarjetas'
                    : `Ver las ${matchingEntries.length} coincidencias aquí`}
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-3 rounded-2xl border-2 border-[#DDD6FE] bg-[#F7F2FF] p-4 text-[#1E0B36]">
              <p className="text-base font-bold text-[#1E0B36]">
                No se encontró un ticket con la hora exacta «{cleanedQuery}» en el filtro actual.
              </p>

              {closestMatches.length > 0 && (
                <div data-testid="closest-time-matches" className="space-y-2.5 pt-1">
                  <p className="text-base font-extrabold text-[#5B21B6]">
                    Tickets más cercanos (a veces el banco registra unos segundos de diferencia):
                  </p>
                  {closestMatches.map(({ entry, diffLabel }) => (
                    <div
                      key={entry.numero}
                      data-testid="closest-time-card"
                      className="rounded-xl border border-[#DDD6FE] bg-white p-3.5 text-[#1E0B36]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-black text-[#1E0B36] tabular-nums">
                            Ticket N° {entry.numero} · {entry.hora}{' '}
                            <span className="font-bold text-[#5B21B6]">
                              ({formatTime12h(entry.hora)})
                            </span>
                          </p>
                          <p className="text-sm font-semibold text-[#4A3566]">
                            {formatDateWithWeekdayEs(entry.fecha)}
                            {entry.cuenta ? ` · ${entry.cuenta}` : ''} ·{' '}
                            <strong className="font-extrabold text-[#854D0E]">{diffLabel}</strong>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onTimeQueryChange(entry.hora);
                            onJumpToTicket(entry.numero);
                          }}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#5B21B6] bg-[#F7F2FF] px-3.5 py-1.5 text-sm font-extrabold text-[#5B21B6] hover:bg-[#EFE5FF]"
                        >
                          <span>Seleccionar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
