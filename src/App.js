import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import PatientDetails from "./components/PatientDetails";
import VitalsCards from "./components/VitalsCards";
import DiagnosisHistory from "./components/DiagnosisHistory";
import DiagnosticList from "./components/DiagnosticList";
import LabResults from "./components/LabResults";
import Aside from "./components/Sidebar";
import "./App.css";

function App() {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.REACT_APP_API_URL;
  const API_USER = process.env.REACT_APP_API_USER;
  const API_PASS = process.env.REACT_APP_API_PASS;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(API_URL, {
          headers: {
            Authorization: "Basic " + btoa(`${API_USER}:${API_PASS}`),
          },
        });
        const data = await res.json();
        const jessica = data.find((p) => p.name === "Jessica Taylor");
        setPatient(jessica);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, [API_URL, API_USER, API_PASS]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (!patient) return <div className="text-center mt-5">No data found</div>;

  const latestDiagnosis = patient.diagnosis_history[0];

  return (
    <div className="d-flex">
      <div className="main-content flex-grow-1">
        <Header />

        {/* Dashboard layout */}
        <div className="container-fluid dashboard-container py-4">
          <div className="row g-4">
            {/* Left Sidebar */}
            <div className="col-md-3">
              <Aside patient={patient} />
            </div>

            {/* Middle section */}
            <div className="col-md-6">
              <DiagnosisHistory diagnosisHistory={patient.diagnosis_history} />
              <VitalsCards latest={latestDiagnosis} />
              <DiagnosticList list={patient.diagnostic_list} />
            </div>

            {/* Right details panel */}
            <div className="col-md-3">
              <PatientDetails patient={patient} />
              <LabResults results={patient.lab_results} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
