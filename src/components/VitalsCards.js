import React from "react";
import "../assets/css/VitalsCards.css";
import respiretory from "../assets/respiratoryrate.svg";
import temperature from "../assets/temperature.svg";
import heartbeat from "../assets/HeartBPM.svg";

const VitalsCards = ({ latest }) => {
  if (!latest) return null;

  const vitals = [
    {
      icon: respiretory,
      label: "Respiratory Rate",
      value: `${latest.respiratory_rate.value} bpm`,
      level: latest.respiratory_rate.levels,
      color: "#E0F3FA",
    },
    {
      icon: temperature,
      label: "Temperature",
      value: `${latest.temperature.value}°F`,
      level: latest.temperature.levels,
      color: "#FFE6E9",
    },
    {
      icon: heartbeat,
      label: "Heart Rate",
      value: `${latest.heart_rate.value} bpm`,
      level: latest.heart_rate.levels,
      color: "#FFE6F1",
    },
  ];

  return (
    <div className="vitals-container">
      {vitals.map((item, index) => (
        <div className="vital-card" key={index} style={{ backgroundColor: item.color }}>
          <div className="vital-icon">
            <img src={item.icon} alt={item.label} />
          </div>
          <div className="vital-value">{item.value}</div>
          <div className="vital-label">{item.label}</div>
          <div className="vital-level">{item.level}</div>
        </div>
      ))}
    </div>
  );
};

export default VitalsCards;
