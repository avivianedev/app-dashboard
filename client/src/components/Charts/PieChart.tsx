import { PieChart } from "@mui/x-charts/PieChart";

const data = [
  { label: "Windows", value: 400, color: "#1E3A8A" },
  { label: "VPN", value: 250, color: "#1D4ED8" },
  { label: "Desbloqueio Login", value: 233, color: "#3B82F6" },
  { label: "Group D", value: 88, color: "#93C5FD" },
  { label: "Group D", value: 51, color: "#BFDBFE" },
];

const settings = {
  margin: { right: 5, left: -20 },
  width: 250,
  height: 250,
  hideLegend: true,
};

export default function PieChartComponent() {
  return (
    <PieChart
      series={[
        {
          data: data,
          innerRadius: 30,
          outerRadius: 100,
          paddingAngle: 2,
          cornerRadius: 5,
          startAngle: -45,
          endAngle: 225,
          cx: 150,
          cy: 120,
        },
      ]}
      {...settings}
      hideLegend={false}
    />
  );
}
