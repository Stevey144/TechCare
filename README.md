# 🩺 Tech.Care Patient Management Dashboard

This project is a **modern healthcare management dashboard** built with **React.js**.  
It allows healthcare professionals to view and manage patient data, diagnostic histories, vitals, and lab results through an intuitive and visually polished interface.

---

## ✨ Features

- 🧍‍♀️ **Patient Sidebar** — Displays a searchable list of patients with avatars, age, and gender.
- 💓 **Diagnosis History Chart** — Shows blood pressure trends (Systolic & Diastolic) over time using Chart.js.
- 🌡️ **Vitals Overview** — Displays the patient’s latest respiratory rate, temperature, and heart rate.
- 🧾 **Diagnostic List** — Displays the list of diagnoses with description and current status.
- 📄 **Lab Results Section** — Lists lab reports (Blood Test, CT Scan, etc.) with downloadable links.
- 📋 **Patient Details Card** — Shows key details like date of birth, gender, contact info, emergency contact, and insurance provider.
- ⚙️ **Responsive Layout** — Built using Bootstrap 5 grid and custom CSS for consistent spacing across all sections.

---

## 🧩 Tech Stack

- **Frontend:** React.js (Create React App)
- **Styling:** CSS3 + Bootstrap 5
- **Charts:** Chart.js + react-chartjs-2
- **Data Source:** API using Basic Authentication (configured via `.env` file)

---

## 🏗️ Project Structure

src/
│
├── components/
│ ├── Header.js
│ ├── Sidebar.js # Patient list
│ ├── DiagnosisHistory.js # Blood pressure chart
│ ├── VitalsCards.js # Respiratory, Temp, Heart Rate
│ ├── DiagnosticList.js # Diagnosis table
│ ├── LabResults.js # Lab test downloads
│ ├── PatientDetails.js # Right-side patient info
│
├── assets/
│ ├── css/
│ │ ├── App.css
│ │ ├── PatientDetails.css
│ │ ├── DiagnosticList.css
│ │ └── VitalsCards.css
│ ├── icons/ # SVG assets for vitals and icons
│
├── App.js
├── index.js
└── README.md

