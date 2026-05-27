import type { StopSet } from "./types";

export const DEFAULT_STOP_POSITIONS = [
  0, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100,
] as const;

export function createDefaultStops(): StopSet {
  const fixed: Record<number, number> = {};
  DEFAULT_STOP_POSITIONS.forEach((pos, i) => {
    fixed[i] = pos;
  });
  return {
    count: DEFAULT_STOP_POSITIONS.length,
    fixed,
  };
}

/**
 * Превращает StopSet в массив фактических позиций (длина = count).
 * Незаданные индексы равномерно интерполируются между ближайшими фиксированными.
 * Если нет фиксации на 0 / count-1, неявно используются 0 и 100.
 */
export function resolveStops(stops: StopSet): number[] {
  const { count, fixed } = stops;
  if (count <= 0) return [];

  // Соберём все опорные точки: фиксированные + неявные границы.
  const knownEntries: Array<[number, number]> = Object.entries(fixed)
    .map(([k, v]) => [Number(k), v] as [number, number])
    .filter(([i]) => i >= 0 && i < count)
    .sort((a, b) => a[0] - b[0]);

  const hasFirst = knownEntries.some(([i]) => i === 0);
  const hasLast = knownEntries.some(([i]) => i === count - 1);
  const known: Array<[number, number]> = [
    ...(hasFirst ? [] : [[0, 0] as [number, number]]),
    ...knownEntries,
    ...(hasLast ? [] : [[count - 1, 100] as [number, number]]),
  ].sort((a, b) => a[0] - b[0]);

  const result = new Array<number>(count);
  for (let segIdx = 0; segIdx < known.length - 1; segIdx++) {
    const [iA, pA] = known[segIdx];
    const [iB, pB] = known[segIdx + 1];
    const span = iB - iA;
    for (let i = iA; i <= iB; i++) {
      const t = span === 0 ? 0 : (i - iA) / span;
      result[i] = pA + (pB - pA) * t;
    }
  }
  return result;
}
