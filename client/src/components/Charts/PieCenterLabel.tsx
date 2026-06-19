import * as React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { useDrawingArea } from "@mui/x-charts/hooks";
import { styled } from "@mui/material/styles";

const data = [
  { value: 55, label: "Solicitação", color: "#1E3A8A" },
  { value: 21, label: "Incidente", color: "#2563EB" },
  { value: 15, label: "Mudança", color: "#60A5FA" },
  { value: 20, label: "Ativ. de mudança", color: "#BAE6FD" },
];

const total = data
  .map((valor) => valor.value)
  .reduce((acc, valorAtual) => acc + valorAtual, 0);

const size = {
  width: 200,
  height: 250,
};

const StyledText = styled("text")(({ theme }) => ({
  fill: theme.palette.text.primary,
  textAnchor: "middle",
  dominantBaseline: "central",
  fontSize: 20,
}));

function PieCenterLabel({ children }: { children: React.ReactNode }) {
  const { width, height, left, top } = useDrawingArea();
  return (
    <StyledText x={left + width / 2} y={top + height / 2}>
      {children}
    </StyledText>
  );
}

export default function PieChartWithCenterLabel() {
  return (
    // <PieChart series={[{ data, innerRadius: 80 }]} {...size}>
    //   <PieCenterLabel>{total} Tickets</PieCenterLabel>
    // </PieChart>

    <PieChart series={[{ data, innerRadius: 80 }]} {...size}>
      <PieCenterLabel>{total} Tickets</PieCenterLabel>
    </PieChart>
  );
}
