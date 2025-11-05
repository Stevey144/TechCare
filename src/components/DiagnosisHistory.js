import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "../assets/css/DiagnosisHistory.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DiagnosisHistory = ({ diagnosisHistory }) => {
  if (!diagnosisHistory || diagnosisHistory.length === 0) return null;

  const months = diagnosisHistory.map((d) => `${d.month}, ${d.year}`);
  const systolic = diagnosisHistory.map((d) => d.blood_pressure.systolic.value);
  const diastolic = diagnosisHistory.map((d) => d.blood_pressure.diastolic.value);

  const latest = diagnosisHistory[diagnosisHistory.length - 1].blood_pressure;

  const data = {
    labels: months,
    datasets: [
      {
        label: "Systolic",
        data: systolic,
        borderColor: "#E66FD2",
        borderWidth: 2,
        pointBackgroundColor: "#E66FD2",
        fill: false,
        tension: 0.4,
      },
      {
        label: "Diastolic",
        data: diastolic,
        borderColor: "#8C6FE6",
        borderWidth: 2,
        pointBackgroundColor: "#8C6FE6",
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#333",
        bodyColor: "#333",
        borderColor: "#ddd",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#555", font: { size: 11 } },
      },
      y: {
        min: 60,
        max: 180,
        ticks: { color: "#555", font: { size: 11 } },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
    },
  };

  return (
    <div className="diagnosis-history-card mb-4">
      <div className="dh-header">
        <h6 className="dh-title">Blood Pressure</h6>
        <span className="dh-period">Last 6 months ▾</span>
      </div>

      <div className="dh-chart-container">
        <div className="dh-chart">
          <Line data={data} options={options} />
        </div>

        <div className="dh-legend">
          <div className="dh-item">
            <span className="dh-dot systolic"></span>
            <div>
              <div className="dh-label">Systolic</div>
              <div className="dh-value">{latest.systolic.value}</div>
              <div className="dh-status higher">{latest.systolic.levels}</div>
            </div>
          </div>

          <div className="dh-item">
            <span className="dh-dot diastolic"></span>
            <div>
              <div className="dh-label">Diastolic</div>
              <div className="dh-value">{latest.diastolic.value}</div>
              <div className="dh-status lower">{latest.diastolic.levels}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;
