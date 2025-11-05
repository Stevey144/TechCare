import React from "react";
import "../assets/css/DiagnosticList.css";

const DiagnosticList = ({ list }) => {
  if (!list || list.length === 0) {
    return (
      <div className="diagnostic-card">
        <div className="empty-state">No diagnostic data available.</div>
      </div>
    );
  }

  return (
    <div className="diagnostic-card">
      <h3 className="diagnostic-title">Diagnostic List</h3>
      <div className="diagnostic-table">
        <div className="table-header">
          <div className="col col-problem">Problem/Diagnosis</div>
          <div className="col col-description">Description</div>
          <div className="col col-status">Status</div>
        </div>

        {list.map((item, index) => (
          <div
            className={`table-row ${index % 2 === 1 ? "alt-row" : ""}`}
            key={index}
          >
            <div className="col col-problem">{item.name}</div>
            <div className="col col-description">{item.description}</div>
            <div className="col col-status">{item.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiagnosticList;
