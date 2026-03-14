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

// const data = [
//   {
//     date: "",
//     inc: 0,
//     req: 0,
//   },
// ];

type TicketMetric = {
  name: string;
  inc: number;
  req: number;
};

interface LineChartExampleProps {
  isAnimationActive?: boolean;
  data: TicketMetric[];
}

// #endregion
const LineChartExample = ({
  isAnimationActive,
  data,
}: LineChartExampleProps) => (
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
