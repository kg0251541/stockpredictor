import { Chart } from "react-chartjs-2";

export default function CandleChart({ data }) {
  const chartData = {
    labels: data.map(d => d.date),
    datasets: [{
      label: "Stock",
      data: data.map(d => ({
        o: d.open,
        h: d.high,
        l: d.low,
        c: d.close
      }))
    }]
  };

  return <Chart type="candlestick" data={chartData} />;
}