import { formatPercentage } from "../shared/stages";

export interface PosterPercentageMetrics {
  availableHeight: number;
  availableWidth: number;
  lineHeight: number;
}

export interface PosterPercentageLayout {
  decimals: number;
  splitAt: number[];
}

export type MeasureText = (text: string) => number;

const MAX_POSTER_PERCENT_DECIMALS = 48;
const MAX_POSTER_PERCENT_ROWS = 6;
const WIDTH_SAFETY = 3;

export function fitPosterPercentage(
  value: number,
  metrics: PosterPercentageMetrics,
  measureText: MeasureText,
): PosterPercentageLayout {
  return fitPosterPercentageText((decimals) => `${formatPercentage(value, decimals)}%`, metrics, measureText);
}

export function fitPosterPercentageText(
  textForDecimals: (decimals: number) => string,
  metrics: PosterPercentageMetrics,
  measureText: MeasureText,
): PosterPercentageLayout {
  if (!metrics.availableWidth) {
    return { decimals: 0, splitAt: [] };
  }

  let decimals = 0;
  let splitAt: number[] = [];
  const maxRows = Math.max(
    1,
    Math.min(MAX_POSTER_PERCENT_ROWS, Math.floor((metrics.availableHeight + 1) / metrics.lineHeight)),
  );

  for (let candidate = 0; candidate <= MAX_POSTER_PERCENT_DECIMALS; candidate += 1) {
    const text = textForDecimals(candidate);
    if (measureText(text) + WIDTH_SAFETY <= metrics.availableWidth) {
      decimals = candidate;
      splitAt = [];
      continue;
    }

    const candidateSplitAt = findBestSplit(text, maxRows, metrics.availableWidth, measureText);
    if (candidateSplitAt.length > 0) {
      decimals = candidate;
      splitAt = candidateSplitAt;
    }
  }

  return { decimals, splitAt };
}

function findBestSplit(
  text: string,
  maxRows: number,
  availableWidth: number,
  measureText: MeasureText,
): number[] {
  for (let rows = 2; rows <= maxRows; rows += 1) {
    const split = packIntoRows(text, rows, availableWidth, measureText);
    if (split.length > 0) {
      return split;
    }
  }

  return [];
}

function packIntoRows(
  text: string,
  rows: number,
  availableWidth: number,
  measureText: MeasureText,
): number[] {
  const splitAt: number[] = [];
  const minimumLineLength = 2;
  let start = 0;

  for (let row = 1; row < rows; row += 1) {
    const rowsRemaining = rows - row;
    const latestSplit = text.length - rowsRemaining * minimumLineLength;
    let bestSplit = 0;

    for (let split = start + minimumLineLength; split <= latestSplit; split += 1) {
      if (measureText(text.slice(start, split)) + WIDTH_SAFETY <= availableWidth) {
        bestSplit = split;
      } else {
        break;
      }
    }

    if (bestSplit === 0) {
      return [];
    }

    splitAt.push(bestSplit);
    start = bestSplit;
  }

  return measureText(text.slice(start)) + WIDTH_SAFETY <= availableWidth ? splitAt : [];
}
