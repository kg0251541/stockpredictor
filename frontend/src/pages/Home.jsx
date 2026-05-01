import Predictor from "../components/Predictor";

export default function Home() {
  return (
    <div className="container">
      <h1 style={{ color: "#00f7ff" }}>Stock AI Predictor</h1>
      <p>AI-based stock forecasting dashboard</p>

      <Predictor />
    </div>
  );
}