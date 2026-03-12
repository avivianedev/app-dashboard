import {
  LineChart,
  XAxis,
  YAxis,
  //artesianGrid,
  Tooltip,
  Legend,
  Line,
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";

const data = [
  {
    name: "06/03",
    inc: 99,
    req: 115,
  },
  {
    name: "07/03",
    inc: 100,
    req: 141,
  },
  {
    name: "08/03",
    inc: 97,
    req: 140,
  },
  {
    name: "09/03",
    inc: 121,
    req: 350,
  },
  {
    name: "10/03",
    inc: 250,
    req: 127,
  },
  {
    name: "11/03",
    inc: 100,
    req: 133,
  },
  {
    name: "12/03",
    inc: 88,
    req: 77,
  },
];

// #endregion
const LineChartExample = ({ isAnimationActive = true }) => (
  <LineChart
    style={{
      width: "100%",
      maxWidth: "800px",
      maxHeight: "250px",
      aspectRatio: 1.618,
    }}
    responsive
    data={data}
    margin={
      {
        // top: 5,
        // right: 30,
        // left: 20,
        // bottom: 5,
      }
    }
  >
    {/* <CartesianGrid strokeDasharray="3 3" /> */}
    <XAxis dataKey="name" />
    <YAxis width="auto" />
    <Tooltip />
    <Legend verticalAlign="top" align="center" />
    <Line
      type="monotone"
      dataKey="inc"
      stroke="#EF4444"
      isAnimationActive={isAnimationActive}
      strokeWidth={3}
      dot={false}
    />
    <Line
      type="monotone"
      dataKey="req"
      stroke="#3CD856"
      isAnimationActive={isAnimationActive}
      strokeWidth={4}
      dot={false}
    />
    <RechartsDevtools />
  </LineChart>
);

export default LineChartExample;
