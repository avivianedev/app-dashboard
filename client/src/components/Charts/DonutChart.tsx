import { PieChart } from "@mui/x-charts/PieChart";

const data = [
  { label: "Incidente", value: 400, color: "#0088FE" },
  { label: "Solicitação", value: 300, color: "#00C49F" },
];

const settings = {
  margin: { right: 5 },
  width: 200,
  height: 250,
  hideLegend: true,
};

export default function DonutChart() {
  return (
    <PieChart
      series={[{ innerRadius: 50, outerRadius: 100, data, arcLabel: "value" }]}
      {...settings}
    />
  );
}
