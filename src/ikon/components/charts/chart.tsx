"use client";
import React from "react";
import { Props } from "@/ikon/components/charts/types";
import PieChart from "@/ikon/components/charts/piechart";
import ColumnLineChart from "@/ikon/components/charts/column-line-chart/index";
import HeatMapChart from "@/ikon/components/charts/heat-map-chart";
import StackedLineChart from "@/ikon/components/charts/stacked-line-chart";
import EChartLineChart from "@/ikon/components/charts/line-charts";
import EChartBarChart from "@/ikon/components/charts/stack-bar-normalization";
import EChartStackBarNormalization from "@/ikon/components/charts/stack-bar-normalization";
import EchartBarChartWithNegative from "@/ikon/components/charts/bar-charts-with-negative";
import EChartSortedBarChart from "@/ikon/components/charts/sorted-bar-charts";
const Chart: React.FC<Props> = ({ type, chartData, configurationObj }) => {
  const renderChart = () => {
    switch (type) {
      case "Stacked-Line-Chart":
        return (
          <StackedLineChart
            chartData={chartData}
            configurationObj={configurationObj}
          />
        );
      case "Pie-Chart":
        return (
          <PieChart chartData={chartData} configurationObj={configurationObj} />
        );
      case "Heat Map Chart":
        return (
          <HeatMapChart
            chartData={chartData}
            configurationObj={configurationObj}
          />
        );
      case "Column-Line-Chart":
        return (
          <ColumnLineChart
            chartData={chartData}
            configurationObj={configurationObj}
          />
        );
      case "Line-Chart":
        return (
          <EChartLineChart
            chartData={chartData}
            configurationObj={configurationObj}
          />
        );
      case "Bar-Chart":
        return (
          <EChartBarChart
            chartData={chartData}
            configurationObj={configurationObj}
          />
        );
      case "Stack-Bar-Chart":
        return (
          <EChartStackBarNormalization
            chartData={chartData}
            chartConfiguration={configurationObj}
          />
        );
      case "Bar-Chart-Negative":
        return (
          <EchartBarChartWithNegative
            chartData={chartData}
            chartConfiguration={configurationObj}
          />
        );
      case "stack-bar-chart-negative":
        return (
          <EChartStackBarNormalization
            chartData={chartData}
            chartConfiguration={configurationObj}
          />
        );
      case "sorted-bar-chart":
        return (
          <EChartSortedBarChart
            chartData={chartData}
            chartConfiguration={configurationObj}
          />
        );
      default:
        return <div>Invalid chart type</div>;
    }
  };

  return <>{renderChart()}</>;
};

export default Chart;
