import { PieChart } from "@mui/x-charts/PieChart";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

interface PieChartProps {
  data: [string, number][];
}

export default function PieChartComponent({ data }: PieChartProps) {
  const { isDark } = useTheme();

  const settings = {
    margin: { right: 5, left: -20 },
    width: 250,
    height: 250,
  };

  const categorys =
    data.length > 0
      ? [
          { label: data[0][0], value: data[0][1], color: "#1E3A8A" },
          { label: data[1][0], value: data[1][1], color: "#1D4ED8" },
          { label: data[2][0], value: data[2][1], color: "#3B82F6" },
          { label: data[3][0], value: data[3][1], color: "#93C5FD" },
          { label: data[4][0], value: data[4][1], color: "#BFDBFE" },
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
          data: categorys,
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
