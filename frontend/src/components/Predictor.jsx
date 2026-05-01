import { useState } from "react";
import axios from "axios";
import LineChartComp from "./LineChartComp";
import VolumeChart from "./VolumeChart";

export default function Predictor() {
  const [stock, setStock] = useState("");
  const [data, setData] = useState([]);
  const [signal, setSignal] = useState("");

  const handlePredict = async () => {
    const res = await axios.get(`http://127.0.0.1:5000/predict?stock=${stock}`);
    setData(res.data.data);
    setSignal(res.data.signal);
  };

  return (
    <div className="card">

      <input
        className="input"
        placeholder="Enter Stock (AAPL, TCS)"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button className="btn" onClick={handlePredict}>
        Predict
      </button>

      <h2>Signal: {signal}</h2>

      {data.length > 0 && (
        <>
          <LineChartComp data={data} />
          <VolumeChart data={data} />
        </>
      )}
    </div>
  );
}