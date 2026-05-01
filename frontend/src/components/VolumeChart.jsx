import { BarChart, Bar, XAxis, YAxis } from "recharts";

export default function VolumeChart({ data }) {
  return (
    <BarChart width={700} height={200} data={data} className="chart">
      <XAxis dataKey="date" />
      <YAxis />
      <Bar dataKey="volume" fill="#00ffa6" />
    </BarChart>
  );
}