import Box from "@mui/material/Box";

import type { Tickets } from "../../types/tickets";
import { BarChart } from "@mui/x-charts/BarChart";
import { SD_OPERATOR_NAME } from "../../constants/operatorName";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

const xLabels = [
  "Alexandre",
  "Cristiano",
  "Iago",
  "João",
  "José",
  "Leandro",
  "Raphael",
  "Renato",
  "Robert",
  "Samuel",
];

const operatorGroup = SD_OPERATOR_NAME;

type SimpleBarChartProps = {
  dataOpen: Tickets[];
  dataClosed: Tickets[];
};

export default function SimpleBarChart({
  dataOpen,
  dataClosed,
}: SimpleBarChartProps) {
  const { isDark } = useTheme();

  const dOpen = dataOpen.reduce(
    (acc, item) => {
      const operatorName = item.createdBy;

      if (!operatorName) return acc;
      if (operatorGroup.includes(operatorName)) {
        acc[operatorName] = (acc[operatorName] || 0) + 1;
      }

      return acc;
    },

    {} as Record<string, number>,
  );

  const dClosed = dataClosed.reduce(
    (acc, item) => {
      const operatorName = item.operator;
      if (!operatorName) return acc;

      if (operatorGroup.includes(operatorName)) {
        acc[operatorName] = (acc[operatorName] || 0) + 1;
      }

      return acc;
    },
    {} as Record<string, number>,
  );

  const listOpen: number[] = [];
  const listClosed: number[] = [];

  const openData = listOpen;
  const closeData = listClosed;
  for (const operator of operatorGroup) {
    listOpen.push(dOpen[operator] || 0);
  }

  for (const operator of operatorGroup) {
    listClosed.push(dClosed[operator] || 0);
  }

  return (
    <Box sx={{ width: "100%", height: 250 }}>
      <BarChart
        sx={{
          "& .MuiBarChart-label ": {
            fill: isDark ? "#ffffff" : "#1c2b3a",
          },
        }}
        borderRadius={2}
        slotProps={{
          legend: {
            sx: {
              color: isDark ? "#ffffff" : "#000000",
            },
          },
        }}
        series={[
          {
            data: openData,
            label: "abertos",
            id: "pvId",
            color: "#2563EB",
            barLabel: "value",
          },
          {
            data: closeData,
            label: "fechados",
            id: "uvId",
            color: "#93C5FD",
            barLabel: "value",
          },
        ]}
        xAxis={[
          {
            data: xLabels,
            height: 28,
            tickLabelStyle: {
              fill: isDark ? "#e2e8f0" : "#1c2b3a",
            },
          },
        ]}
        yAxis={[
          {
            width: 30,
            tickLabelStyle: {
              fill: isDark ? "#e2e8f0" : "#1c2b3a",
            },
          },
        ]}
      />
    </Box>
  );
}
