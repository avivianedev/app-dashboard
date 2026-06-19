import ReactApexChart from "react-apexcharts";

const RadialBar = () => {
  const options = {
    chart: { type: "radialBar" },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: { fontSize: "14px" },
          value: { fontSize: "20px" },
          total: {
            show: true,
            label: "Absorção N1",
            formatter: () => "87%",
          },
        },
      },
    },
    labels: ["N1", "Field"],
    colors: ["#1D4ED8", "#93C5FD"],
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
