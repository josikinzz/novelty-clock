export interface ChartPoint {
  x: number;
  y: number;
}

export interface ChartGridline {
  value: number;
  x1: number;
  x2: number;
  y: number;
}

export interface StepChartGeometryInput {
  percentages: number[];
  width: number;
  height: number;
  markerSize: number;
  markerPadding?: number;
  gridlineValues?: number[];
}

export interface StepChartGeometry {
  gridlines: ChartGridline[];
  markerPoints: ChartPoint[];
  stepPath: string;
}

const DEFAULT_GRIDLINE_VALUES = [0, 25, 50, 75, 100];

export function calculateStepChartGeometry({
  percentages,
  width,
  height,
  markerSize,
  markerPadding = 2,
  gridlineValues = DEFAULT_GRIDLINE_VALUES,
}: StepChartGeometryInput): StepChartGeometry {
  const padding = markerSize / 2 + markerPadding;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;

  const yForPercentage = (percentage: number) => {
    const clamped = Math.max(0, Math.min(100, percentage));
    return padding + (1 - clamped / 100) * plotHeight;
  };

  const markerPoints = percentages.map((percentage, index) => {
    const x = percentages.length === 1
      ? width / 2
      : padding + (plotWidth * index) / (percentages.length - 1);

    return { x, y: yForPercentage(percentage) };
  });

  const stepPath = markerPoints.reduce((path, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`;
    }

    const previous = markerPoints[index - 1];
    return `${path} L ${point.x} ${previous.y} L ${point.x} ${point.y}`;
  }, "");

  const gridlines = gridlineValues.map((value) => ({
    value,
    x1: padding,
    x2: width - padding,
    y: yForPercentage(value),
  }));

  return { gridlines, markerPoints, stepPath };
}
