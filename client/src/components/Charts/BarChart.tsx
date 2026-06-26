import Box from "@mui/material/Box";
import { BarChart } from "@mui/x-charts/BarChart";
import { useTickets } from "../../hooks/useTickets";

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

const operatorGroup = [
  "Diego Fonseca",
  "Marcos Teixeira",
  "Pedro Ramos",
  "Rafael Nunes",
  "Bruno Cardoso",
  "Thiago Barros",
  "Felipe Moreira",
  "Gustavo Pires",
  "Vinicius Farias",
  "Eduardo Vieira",
];

export default function SimpleBarChart() {
  const { open, closed } = useTickets();

  const dataOpen = open.reduce(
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

  const dataClosed = closed.reduce(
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
    listOpen.push(dataOpen[operator] || 0);
  }

  for (const operator of operatorGroup) {
    listClosed.push(dataClosed[operator] || 0);
  }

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
