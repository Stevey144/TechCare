import React from "react";
import "../assets/css/PatientDetails.css"
import birthicon from "../assets/BirthIcon.svg";
import phoneIcon from "../assets/PhoneIcon.svg";
import genderIocn from "../assets/FemaleIcon.svg";
import insurance from "../assets/InsuranceIcon.svg";

const Row = ({ icon, label, value }) => (
  <div className="pd-row">
    <div className="pd-icon-wrap">
      <img src={icon} alt="" aria-hidden="true" />
    </div>
    <div className="pd-text">
      <div className="pd-label">{label}</div>
      <div className="pd-value">{value}</div>
    </div>
  </div>
);

export default function PatientDetails({ patient }) {
  if (!patient) {
    return (
      <aside className="patient-details-card">
        <div className="pd-empty">Loading patient...</div>
      </aside>
    );
  }

  return (
    <aside className="patient-details-card">
      <div className="pd-avatar-wrap">
        <img src={patient.profile_picture} alt={patient.name} className="pd-avatar" />
      </div>

      <h3 className="pd-name">{patient.name}</h3>

      <div className="pd-rows">
        <Row
          icon={birthicon}
          label="Date Of Birth"
          value={patient.date_of_birth || "—"}
        />
        <Row icon={genderIocn} label="Gender" value={patient.gender || "—"} />
        <Row
          icon={phoneIcon}
          label="Contact Info."
          value={patient.phone_number || "—"}
        />
        <Row
          icon={phoneIcon}
          label="Emergency Contacts"
          value={patient.emergency_contact || "—"}
        />
        <Row
          icon={insurance}
          label="Insurance Provider"
          value={patient.insurance_type || "—"}
        />
      </div>

      <button className="pd-button" type="button">Show All Information</button>
    </aside>
  );
}
