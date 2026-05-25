export type StageScale = "human" | "earth" | "universe";

export type StageIconId =
  | "atom"
  | "bacteria"
  | "bot"
  | "bow-arrow"
  | "building"
  | "cell"
  | "chart-no-axes-combined"
  | "chip"
  | "cog"
  | "earth"
  | "fish"
  | "galaxy"
  | "globe"
  | "heart"
  | "hydrogen-helium"
  | "layers"
  | "pen"
  | "person"
  | "plant"
  | "solar"
  | "star"
  | "target"
  | "users"
  | "wheat"
  | "worm"
  | "zap";

export type StageExistenceGrammar = "singular" | "plural";

export interface StageDefinition {
  id: string;
  name: string;
  startYear?: number;
  yearsAgo?: number;
  verb?: "had" | "been in" | "were";
  iconId: StageIconId;
  existenceGrammar?: StageExistenceGrammar;
  posterVisible?: boolean;
}

export interface TimelineEvent {
  name: string;
  year?: number;
  yearsAgo?: number;
}

export interface TimelineSection {
  id: StageScale;
  title: string;
  events: TimelineEvent[];
}

export interface StageValue {
  id: string;
  name: string;
  iconId: StageIconId;
  percentage: number;
  label: string;
  ageLabel: string;
  existencePhrase: string;
  verb: "had" | "been in" | "were";
  posterVisible: boolean;
}

export interface StageGroupMeta {
  eyebrow: string;
  accent: string;
  iconId: StageIconId;
  surface: string;
  shareLabel: string;
}

export interface StageGroup {
  id: StageScale;
  title: string;
  meta: StageGroupMeta;
  span: number;
  decimals: number;
  values: StageValue[];
  timeline: TimelineSection;
}

export interface StagesModel {
  now: Date;
  currentYear: number;
  human: StageGroup & {
    homoGenusCivilizationPercentage: number;
  };
  earth: StageGroup;
  universe: StageGroup;
}

const HUMAN_HISTORY_START_YEAR = -300000;
const AGRICULTURE_START_YEAR = -10000;
const HOMO_GENUS_START_YEARS_AGO = 2_500_000;
const EARTH_HISTORY_YEARS = 4_550_000_000;
const UNIVERSE_HISTORY_YEARS = 13_800_000_000;

export const STAGE_GROUP_META: Record<StageScale, StageGroupMeta> = {
  human: {
    eyebrow: "human scale",
    accent: "oklch(0.77 0.18 19)",
    iconId: "person",
    surface: "oklch(0.16 0.045 12)",
    shareLabel: "of humanity",
  },
  earth: {
    eyebrow: "planet scale",
    accent: "oklch(0.76 0.14 170)",
    iconId: "earth",
    surface: "oklch(0.16 0.04 178)",
    shareLabel: "of earth",
  },
  universe: {
    eyebrow: "cosmic scale",
    accent: "oklch(0.83 0.15 78)",
    iconId: "galaxy",
    surface: "oklch(0.16 0.04 285)",
    shareLabel: "of existence",
  },
};

export const HUMAN_STAGES: StageDefinition[] = [
  {
    id: "hunter-gatherers",
    name: "Hunter Gatherers",
    startYear: HUMAN_HISTORY_START_YEAR,
    verb: "were",
    iconId: "bow-arrow",
    existenceGrammar: "plural",
  },
  { id: "agriculture", name: "Agriculture", startYear: -10000, iconId: "wheat" },
  { id: "cities", name: "Cities", startYear: -4000, iconId: "building", existenceGrammar: "plural" },
  { id: "written-language", name: "Written Language", startYear: -3400, iconId: "pen" },
  { id: "steam-power", name: "Steam Power", startYear: 1769, iconId: "cog" },
  { id: "electricity", name: "Electricity", startYear: 1800, iconId: "zap" },
  { id: "computers", name: "Computers", startYear: 1946, iconId: "chip", existenceGrammar: "plural" },
  { id: "information-age", name: "The Internet", startYear: 1990, verb: "been in", iconId: "globe" },
  { id: "intelligence-age", name: "Artificial Intelligence", startYear: 2022.917, verb: "been in", iconId: "bot" },
];

export const EARTH_STAGES: StageDefinition[] = [
  { id: "simple-cells", name: "Simple Cells", yearsAgo: 3_800_000_000, iconId: "cell", existenceGrammar: "plural" },
  { id: "photosynthesis", name: "Photosynthesis", yearsAgo: 3_000_000_000, iconId: "solar" },
  { id: "complex-cells", name: "Complex Cells", yearsAgo: 2_000_000_000, iconId: "bacteria", existenceGrammar: "plural" },
  { id: "multicellular-life", name: "Multicellular Life", yearsAgo: 1_000_000_000, iconId: "plant" },
  { id: "simple-animals", name: "Simple Animals", yearsAgo: 600_000_000, iconId: "worm", existenceGrammar: "plural" },
  { id: "complex-animals", name: "Complex Animals", yearsAgo: 550_000_000, iconId: "fish", existenceGrammar: "plural" },
  { id: "homo-genus", name: "Homeo Genus", yearsAgo: 2_500_000, iconId: "users" },
  { id: "modern-humans", name: "Modern Humans", yearsAgo: 300_000, iconId: "person", existenceGrammar: "plural" },
  { id: "cities", name: "Cities", yearsAgo: 6_000, iconId: "building", existenceGrammar: "plural" },
];

export const UNIVERSE_STAGES: StageDefinition[] = [
  { id: "matter", name: "Matter", yearsAgo: 13_799_953_000, iconId: "atom" },
  {
    id: "hydrogen-helium",
    name: "Hydrogen and Helium Atoms",
    yearsAgo: 13_799_620_000,
    iconId: "hydrogen-helium",
    existenceGrammar: "plural",
  },
  { id: "stars", name: "Stars", yearsAgo: 13_600_000_000, iconId: "star", existenceGrammar: "plural" },
  { id: "galaxies", name: "Galaxies", yearsAgo: 13_300_000_000, iconId: "galaxy", existenceGrammar: "plural" },
  { id: "earth", name: "Earth", yearsAgo: 4_550_000_000, iconId: "earth" },
  { id: "life", name: "Life", yearsAgo: 3_800_000_000, iconId: "bacteria" },
  { id: "multicellular-life", name: "Multicellular Life", yearsAgo: 1_000_000_000, iconId: "plant" },
  { id: "complex-animals", name: "Complex Animals", yearsAgo: 550_000_000, iconId: "fish", existenceGrammar: "plural" },
  { id: "homo-genus", name: "Homeo Genus", yearsAgo: 2_500_000, iconId: "users" },
  { id: "cities", name: "Cities", yearsAgo: 6_000, iconId: "building", existenceGrammar: "plural", posterVisible: false },
];

export const TIMELINE_SECTIONS: TimelineSection[] = [
  {
    id: "human",
    title: "Modern Humans",
    events: [
      { name: "First Anatomically Modern Humans", year: -300000 },
      { name: "Agriculture Begins", year: -10000 },
      { name: "First Cities", year: -4000 },
      { name: "Invention of Writing (beginning of recorded history)", year: -3400 },
      { name: "Steam Power (Watt patents improved steam engine)", year: 1769 },
      { name: "First use of electricity (Volta invents electrical battery)", year: 1800 },
      { name: "First Electronic Computer", year: 1946 },
      { name: "The Internet", year: 1990 },
      { name: "Artificial Intelligence", year: 2022 },
    ],
  },
  {
    id: "earth",
    title: "Earth",
    events: [
      { name: "Formation of Earth", yearsAgo: 4_550_000_000 },
      { name: "Simple Cells (bacteria/prokaryotes)", yearsAgo: 3_800_000_000 },
      { name: "Photosynthesis", yearsAgo: 3_000_000_000 },
      { name: "Complex cells (Eukaryotes)", yearsAgo: 2_000_000_000 },
      { name: "Multicellular Life", yearsAgo: 1_000_000_000 },
      { name: "Simple Animals", yearsAgo: 600_000_000 },
      { name: "Complex Animals", yearsAgo: 550_000_000 },
      { name: "Homo Genus", yearsAgo: 2_500_000 },
      { name: "Modern Humans", yearsAgo: 300_000 },
    ],
  },
  {
    id: "universe",
    title: "The Universe",
    events: [
      { name: "The Big Bang", yearsAgo: 13_800_000_000 },
      { name: "Matter Domination Era", yearsAgo: 13_799_953_000 },
      { name: "Hydrogen and Helium Atoms form", yearsAgo: 13_799_620_000 },
      { name: "First stars form", yearsAgo: 13_600_000_000 },
      { name: "First Galaxies form", yearsAgo: 13_300_000_000 },
      { name: "Earth forms", yearsAgo: 4_550_000_000 },
      { name: "First life forms", yearsAgo: 3_800_000_000 },
      { name: "First multicellular life", yearsAgo: 1_000_000_000 },
      { name: "First complex animals", yearsAgo: 550_000_000 },
      { name: "Homo Genus starts", yearsAgo: 2_500_000 },
      { name: "First cities", yearsAgo: 6_000 },
    ],
  },
];

export const EXPLANATORY_NOTES = {
  human:
    "This timeline is just for Homo sapiens. The broader Homo genus, which includes species like Neanderthals, Denisovans, Homo erectus, and Homo floresiensis that coexisted alongside our ancestors, has existed for the past 2,500,000 years. If we use that timeframe instead, human civilisation starting with agriculture represents just the most recent percentage shown here of Homo genus history.",
  earth:
    "Dating early life is challenging. The earliest undisputed stromatolite fossils are about 3.5 billion years old, though geochemical evidence suggests life may have existed 3.8 billion years ago. Oxygenic photosynthesis by cyanobacteria eventually led to the Great Oxidation Event about 2.4 billion years ago, which transformed Earth's atmosphere and made complex life possible.",
  universe:
    "Recent observations from the James Webb Space Telescope suggest that galaxies may have formed even earlier than previously thought, possibly as early as 200-400 million years after the Big Bang. The universe's age of 13.8 billion years is measured with remarkable precision of +/-1% using the cosmic microwave background radiation left over from the recombination epoch.",
};

export function buildStagesModel(now: Date): StagesModel {
  const currentYear = getFractionalYear(now);
  const humanSpan = currentYear + Math.abs(HUMAN_HISTORY_START_YEAR);
  const earthSpan = currentYear + EARTH_HISTORY_YEARS;
  const universeSpan = currentYear + UNIVERSE_HISTORY_YEARS;

  const humanValues = HUMAN_STAGES.map((stage) => {
    const yearsAgo = yearToYearsAgo(stage.startYear ?? 0, currentYear);
    const percentage = stage.id === "hunter-gatherers"
      ? 100 - calculatePercentage(yearToYearsAgo(AGRICULTURE_START_YEAR, currentYear), humanSpan)
      : calculatePercentage(yearsAgo, humanSpan);

    return {
      id: stage.id,
      name: stage.name,
      iconId: stage.iconId,
      percentage,
      label: "of Human History",
      ageLabel: stage.id === "hunter-gatherers"
        ? formatYearsAgoShort(yearToYearsAgo(HUMAN_HISTORY_START_YEAR, currentYear))
        : formatYearRounded(stage.startYear ?? 0),
      existencePhrase: formatExistencePhrase(stage),
      verb: stage.verb ?? "had",
      posterVisible: stage.posterVisible ?? true,
    };
  });

  const earthValues = EARTH_STAGES.map((stage) => yearsAgoStageValue(stage, earthSpan, "of Earth's History"));
  const universeValues = UNIVERSE_STAGES.map((stage) => yearsAgoStageValue(stage, universeSpan, "of Existence"));

  return {
    now,
    currentYear,
    human: {
      id: "human",
      title: "Humanity",
      meta: STAGE_GROUP_META.human,
      span: humanSpan,
      decimals: 12,
      values: humanValues,
      timeline: TIMELINE_SECTIONS[0],
      homoGenusCivilizationPercentage: calculatePercentage(
        yearToYearsAgo(AGRICULTURE_START_YEAR, currentYear),
        currentYear + HOMO_GENUS_START_YEARS_AGO,
      ),
    },
    earth: {
      id: "earth",
      title: "Earth",
      meta: STAGE_GROUP_META.earth,
      span: earthSpan,
      decimals: 16,
      values: earthValues,
      timeline: TIMELINE_SECTIONS[1],
    },
    universe: {
      id: "universe",
      title: "Universe",
      meta: STAGE_GROUP_META.universe,
      span: universeSpan,
      decimals: 17,
      values: universeValues,
      timeline: TIMELINE_SECTIONS[2],
    },
  };
}

export function getFractionalYear(now: Date): number {
  return now.getFullYear()
    + now.getMonth() / 12
    + now.getDate() / 365
    + now.getHours() / 8760
    + now.getMinutes() / 525600
    + now.getSeconds() / 31536000
    + now.getMilliseconds() / 31536000000;
}

export function calculatePercentage(eventYearsAgo: number, baseYearsAgo: number): number {
  return (eventYearsAgo / baseYearsAgo) * 100;
}

export function yearToYearsAgo(year: number, currentYear: number): number {
  return currentYear - year;
}

export function formatPercentage(value: number, decimals: number): string {
  return value.toFixed(decimals);
}

const CLOCK_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function formatClock(now: Date): string {
  const base = CLOCK_FORMATTER.format(now);

  return `${base}.${String(now.getMilliseconds()).padStart(3, "0")}`;
}

export function formatYearRounded(year: number): string {
  const rounded = Math.round(year);
  if (rounded < 0) {
    return `${Math.abs(rounded).toLocaleString()} BC`;
  }
  return `${rounded} AD`;
}

export function formatEventDate(event: TimelineEvent): string {
  if (typeof event.year === "number") {
    return formatYearRounded(event.year);
  }
  return formatYearsAgo(event.yearsAgo ?? 0);
}

export function formatYearsAgo(yearsAgo: number): string {
  if (yearsAgo >= 1_000_000_000) {
    return `${(yearsAgo / 1_000_000_000).toFixed(2)} billion years ago`;
  }
  if (yearsAgo >= 1_000_000) {
    return `${(yearsAgo / 1_000_000).toFixed(1)} million years ago`;
  }
  return `${Math.round(yearsAgo).toLocaleString()} years ago`;
}

export function formatYearsAgoShort(yearsAgo: number): string {
  const abs = Math.abs(yearsAgo);
  if (abs >= 1_000_000_000) {
    return `${(abs / 1_000_000_000).toFixed(1)}B yrs ago`;
  }
  if (abs >= 1_000_000) {
    return `${(abs / 1_000_000).toFixed(1)}M yrs ago`;
  }
  if (abs >= 1_000) {
    return `${(abs / 1_000).toFixed(1)}k yrs ago`;
  }
  return `${Math.round(abs)} yrs ago`;
}

export function percentToWidth(value: number): string {
  return String(Math.max(0, Math.min(100, value)));
}

function yearsAgoStageValue(stage: StageDefinition, span: number, label: string): StageValue {
  const yearsAgo = stage.yearsAgo ?? 0;
  return {
    id: stage.id,
    name: stage.name,
    iconId: stage.iconId,
    percentage: calculatePercentage(yearsAgo, span),
    label,
    ageLabel: formatYearsAgoShort(yearsAgo),
    existencePhrase: formatExistencePhrase(stage),
    verb: stage.verb ?? "had",
    posterVisible: stage.posterVisible ?? true,
  };
}

function formatExistencePhrase(stage: Pick<StageDefinition, "existenceGrammar">): string {
  return stage.existenceGrammar === "plural" ? "have existed for..." : "has existed for...";
}
