import React from "react";
import "../assets/css/Aside.css";
import moreIcon from "../assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg";
import searchIcon from "../assets/search_FILL0_wght300_GRAD0_opsz24.svg" // search icon if available

const Aside = ({ patient }) => {
  // Ensure data is consistent (single object or array)
  const patientList = Array.isArray(patient) ? patient : patient ? [patient] : [];

  return (
    <aside className="patients-aside">
      {/* Header */}
      <div className="aside-header">
        <h4>Patients</h4>
        <img src={searchIcon} alt="Search" className="aside-search-icon" />
      </div>

      {/* Patient List */}
      <div className="patients-list">
        {patientList.length > 0 ? (
          patientList.map((p, index) => (
            <div
              key={index}
              className={`patient-card ${
                p.name === "Jessica Taylor" ? "active" : ""
              }`}
            >
              <div className="patient-info">
                <img
                  src={p.profile_picture}
                  alt={p.name}
                  className="patient-avatar"
                />
                <div className="patient-details">
                  <p className="patient-name">{p.name}</p>
                  <p className="patient-meta">
                    {p.gender}, {p.age}
                  </p>
                </div>
              </div>

              <img src={moreIcon} alt="More options" className="more-icon" />
            </div>
          ))
        ) : (
          <p className="no-data">No patient data available</p>
        )}
      </div>
    </aside>
  );
};

export default Aside;