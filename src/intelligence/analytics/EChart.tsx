import { useEffect, useRef } from "react";
import { LineChart } from "echarts/charts";
import {
  GridComponent,
  TooltipComponent,
  type GridComponentOption,
  type TooltipComponentOption
} from "echarts/components";
import {
  init,
  use as registerEChartsModules,
  type ComposeOption,
  type ECharts,
  type SetOptionOpts
} from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import type { LineSeriesOption } from "echarts/charts";

registerEChartsModules([
  LineChart,
  GridComponent,
  TooltipComponent,
  CanvasRenderer
]);

export type AscensionChartOption = ComposeOption<
  LineSeriesOption | GridComponentOption | TooltipComponentOption
>;

interface EChartProps {
  readonly option: AscensionChartOption;
  readonly ariaLabel: string;
}

const setOptions: SetOptionOpts = {
  notMerge: true,
  lazyUpdate: true
};

export function EChart({ option, ariaLabel }: EChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ECharts | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const chart = init(container, undefined, { renderer: "canvas" });
    chartRef.current = chart;
    const resizeObserver = new ResizeObserver(() => chart.resize());
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(option, setOptions);
  }, [option]);

  return (
    <div
      aria-label={ariaLabel}
      className="chart-canvas"
      ref={containerRef}
      role="img"
    />
  );
}
