import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function LineChartComp({ data }) {
  return (
    <LineChart width={700} height={300} data={data} className="chart">
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line dataKey="price" stroke="#00f7ff" />
    </LineChart>
  );
}