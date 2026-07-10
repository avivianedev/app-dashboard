import ReactApexChart from "react-apexcharts";
import type { Tickets } from "../../types/tickets";
import { useTheme } from "../../contexts/ThemeContext/ThemeContext";

type RadialBarProps = {
  dataSD: Tickets[];
  dataField: Tickets[];
};

const RadialBar = ({ dataField, dataSD }: RadialBarProps) => {
  const { isDark } = useTheme();
  const total = dataField.length + dataSD.length;
  const series = [
    Math.round((dataSD.length / total) * 100),
    Math.round((dataField.length / total) * 100),
  ];

  const percent = Math.round((dataSD.length / total) * 100);
  const options = {
    chart: { type: "radialBar" },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: { fontSize: "14px" },
          value: { fontSize: "20px" },

          total: {
            color: isDark ? "#e2e8f0" : "#1c2b3a",
            show: true,
            label: "Absorção N1",
            formatter: () => `${percent}%`,
          },
        },
      },
    },
    labels: ["N1", "Field"],
    colors: ["#1D4ED8", "#3B82F6"],
  };

  return (
    <ReactApexChart
      type="radialBar"
      options={options}
      series={series}
      height={250}
    />
  );
};

export default RadialBar;
