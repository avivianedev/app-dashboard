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

  const colors = ["#1E3A8A", "#1D4ED8", "#3B82F6", "#93C5FD", "#BFDBFE"];
  const categorys = data.map((element, index) => {
    return { label: element[0], value: element[1], color: colors[index] };
  });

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
