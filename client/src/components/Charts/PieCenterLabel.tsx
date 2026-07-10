import * as React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

const size = {
  width: 200,
  height: 250,
};

const StyledText = styled("text")(() => ({
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 20,
}));

function PieCenterLabel({ children }: { children: React.ReactNode }) {
  const { isDark } = useTheme();
  const { width, height, left, top } = useDrawingArea();

  return (
    <StyledText
      x={left + width / 2}
      y={top + height / 2}
      fill={isDark ? "rgba(250, 250, 250, 0.87)" : "rgba(0, 0, 0, 0.87)"}
    >
      {children}
    </StyledText>
  );
}

type PieChartWithCenterLabelProps = {
  callType: Record<string, number>;
};

export default function PieChartWithCenterLabel({
  callType,
}: PieChartWithCenterLabelProps) {
  const { isDark } = useTheme();
  const { incidents, request, operatorChange, operatorChangeActivities } =
    callType;

  const data = [
    { value: request, label: "Solicitação", color: "#1E3A8A" },
    { value: incidents, label: "Incidente", color: "#2563EB" },
    { value: operatorChange, label: "Mudança", color: "#60A5FA" },
    {
      value: operatorChangeActivities,
      label: "Ativ. de mudança",
      color: "#BAE6FD",
    },
  ];

  const total = data
    .map((valor) => valor.value)
    .reduce((acc, valorAtual) => acc + valorAtual, 0);

  return (
    <PieChart
      slotProps={{
        legend: {
          sx: {
            color: isDark ? "#ffffff" : "#000000",
          },
        },
      }}
      series={[{ data, innerRadius: 80 }]}
      {...size}
    >
      <PieCenterLabel>{total} Tickets</PieCenterLabel>
    </PieChart>
  );
}
