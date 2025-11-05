import React from "react";
import "../assets/css/LabResults.css";
import downloadIcon from "../assets/download_FILL0_wght300_GRAD0_opsz24.svg"; // Make sure this file exists in your assets folder

const LabResults = ({ results }) => {
  if (!results || results.length === 0) return null;

  return (
    <div className="lab-results-card">
      <h5 className="lab-title">Lab Results</h5>
      <ul className="lab-list">
        {results.map((result, index) => (
          <li
            key={index}
            className={`lab-item ${index === 1 ? "active" : ""}`} // highlight second one (like CT Scans in image)
          >
            <span className="lab-name">{result}</span>
            <img src={downloadIcon} alt="Download" className="lab-icon" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LabResults;
