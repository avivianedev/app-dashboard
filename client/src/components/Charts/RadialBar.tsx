import ReactApexChart from "react-apexcharts";
import { useTheme } from "../../contexts/ThemeContext";
import "./Chart.module.scss";

const RadialBar = () => {
  const { isDark } = useTheme();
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
            formatter: () => "87%",
          },
        },
      },
    },
    labels: ["N1", "Field"],
    colors: ["#1D4ED8", "#3B82F6"],
  };

  const total = 320 + 47;
  const series = [
    Math.round((320 / total) * 100), // N1
    Math.round((47 / total) * 100), // Field
  ];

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
