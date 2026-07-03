import { PieChart } from "@mui/x-charts/PieChart";
import { useTickets } from "../../hooks/useTickets";
import { useTheme } from "../../contexts/ThemeContext";

export default function PieChartComponent() {
  const { top5 } = useTickets();
  const { isDark } = useTheme();

  const settings = {
    margin: { right: 5, left: -20 },
    width: 250,
    height: 250,
  };

  const data =
    top5.length > 0
      ? [
          { label: top5[0][0], value: top5[0][1], color: "#1E3A8A" },
          { label: top5[1][0], value: top5[1][1], color: "#1D4ED8" },
          { label: top5[2][0], value: top5[2][1], color: "#3B82F6" },
          { label: top5[3][0], value: top5[3][1], color: "#93C5FD" },
          { label: top5[4][0], value: top5[4][1], color: "#BFDBFE" },
        ]
      : [];

  return (
    <PieChart
      slotProps={{
        legend: {
          sx: {
            color: isDark ? "#ffffff" : "#000000",
          },
        },
      }}
      series={[
        {
          data: data,
          innerRadius: 30,
          outerRadius: 100,
          paddingAngle: 2,
          cornerRadius: 5,
          startAngle: -45,
          endAngle: 225,
          cx: 125,
          cy: 125,
        },
      ]}
      {...settings}
      hideLegend={false}
      sx={{ overflow: "hidden" }}
    />
  );
}
