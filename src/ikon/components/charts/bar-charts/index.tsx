"use client";

import React, { useEffect, useRef, useState } from "react";
import { BarChartProps } from "@/ikon/components/charts/bar-charts/type";
import useECharts from "@/ikon/components/charts/useECharts"; // Import the useECharts hook
import useDarkModeObserver from "@/ikon/components/charts/useDarkModeObserver";
import { useThemeOptions } from "@/ikon/components/theme-provider";
import { getColorScale } from "@/ikon/components/charts/common-function";

const EChartBarChart: React.FC<BarChartProps> = ({
  chartData,
  configurationObj,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  const { state } = useThemeOptions();

  // Using the useECharts hook to handle chart initialization and resizing
  const chartInstance = useECharts(chartRef as React.RefObject<HTMLDivElement>);

  // Use useEffect to delay initialization until client-side rendering
  useEffect(() => {
    setIsClient(true); // Mark component as client-rendered
  }, []);
  useEffect(() => {
    if (chartInstance) {
      // Destructure configurationObj to extract values
      const colorScale = getColorScale(chartData, state);
      const {
        title,
        showLegend,
        categoryKey,
        showScrollx,
        valueKey,
        showCursor,
        showoverallTooltip,
        overallTooltip,
        xAxisLabel,
        yAxisLabel,
        onHitFn,
      } = configurationObj;
      const defaultTooltip = {
        trigger: "item",
        formatter: overallTooltip,
        axisPointer: {
          type: showCursor ? "cross" : "shadow",
        },
      };

      const defaultLegend = {
        orient: "horizontal",
        bottom: 0,
        left: "right",
      };
      const options = {
        title: {
          text: title || "Default Title",
          // left: 'center',
        },
        // tooltip: {
        //   trigger: 'axis',
        // },
        legend: showLegend ? defaultLegend : { show: false },
        tooltip:
          showoverallTooltip !== undefined
            ? showoverallTooltip
              ? defaultTooltip
              : undefined
            : defaultTooltip,
        toolbox: {
          feature: {
            dataView: { show: true, readOnly: false },
            magicType: { show: true, type: ["line", "bar"] },
            restore: { show: true },
            saveAsImage: { show: true },
          },
        },
        // legend: showLegend !== undefined ? (showLegend ? defaultLegend : undefined) : defaultLegend,
        xAxis: {
          type: "category",
          data: chartData.map((item: any) => item[categoryKey]),
          name: xAxisLabel || "",
          nameLocation: "middle",
          nameGap: 20,
          axisLabel: {
            interval: showScrollx ? "auto" : 0,
          },
        },
        yAxis: {
          type: "value",
          name: yAxisLabel || "",
          nameLocation: "middle",
          nameGap: 25,
        },
        series: [
          {
            name: "Value",
            type: "bar",
            data: chartData.map((item: any) => item[valueKey]),
            barWidth: "60%",
            itemStyle: {
              color: (params: any) =>
                colorScale[params.dataIndex % colorScale.length],
            },
          },
        ],
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        cursor: configurationObj.showCursor ? "pointer" : "default",
        dataZoom: [
          // {
          //   type: 'slider',    // Use the slider type for zooming
          //   show: true,
          //   xAxisIndex: [0],   // Enable zoom on the x-axis (category axis)
          //   start: configurationObj.zoomStartIndex || 0,  // Start zoom
          //   end: configurationObj.zoomEndIndex || 100,   // End zoom
          // },
          {
            type: "inside", // Use the inside zoom, allowing zooming with mouse wheel or touch
            xAxisIndex: [0], // Enable zoom on the x-axis (category axis)
            start: configurationObj.zoomStartIndex || 0, // Start zoom
            end: configurationObj.zoomEndIndex || 100, // End zoom
          },
        ],
      };

      // Apply the options to the chart
      chartInstance.setOption(options);

      if (typeof onHitFn === "function") {
        chartInstance.on("click", onHitFn);
      }

      return () => {
        chartInstance.off("click", onHitFn);
      };
    }
  }, [chartInstance, chartData, configurationObj]);

  const isDarkModeEnabled = state.mode === "dark";
  useDarkModeObserver(chartInstance, isDarkModeEnabled);

  return (
    <div
      ref={chartRef}
      style={{ width: "100%", height: "100%", minHeight: "350px" }}
    />
  );
};

export default EChartBarChart;
