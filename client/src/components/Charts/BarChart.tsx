import Box from "@mui/material/Box";
import { BarChart } from "@mui/x-charts/BarChart";

const openData = [10, 8, 15, 4, 7, 1, 5, 14, 2, 0];
const closeData = [8, 7, 32, 4, 14, 0, 3, 11, 2, 0];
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

export default function SimpleBarChart() {
  return (
    <Box sx={{ width: "100%", height: 250 }}>
      <BarChart
        series={[
          { data: openData, label: "abertos", id: "pvId", color: "#2563EB" },
          { data: closeData, label: "fechados", id: "uvId", color: "#93C5FD" },
        ]}
        xAxis={[{ data: xLabels, height: 28 }]}
        yAxis={[{ width: 30 }]}
      />
    </Box>
  );
}
