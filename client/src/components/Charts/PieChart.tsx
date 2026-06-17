import { PieChart } from "@mui/x-charts/PieChart";

const data = [
  { label: "Windows", value: 400, color: "#e53935" },
  { label: "VPN", value: 250, color: "#f9a825" },
  { label: "Desbloqueio Login", value: 233, color: "#00C49F" },
  { label: "Group D", value: 88, color: "#FF8042" },
  { label: "Group D", value: 51, color: "#FF8042" },
];

const settings = {
  margin: { right: 5 },
  width: 300,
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
