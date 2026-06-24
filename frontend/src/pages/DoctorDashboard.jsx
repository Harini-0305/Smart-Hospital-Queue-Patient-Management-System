import { useState } from "react";
import { jsPDF } from "jspdf";

function DoctorDashboard({
  currentToken,
  queue = [],
  setQueue,
  setCurrentToken,
}) {
  const [notes, setNotes] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [completedPatients, setCompletedPatients] = useState([]);

  const downloadReport = (patient) => {
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("MediQueue Hospital", 20, 20);

    doc.setFontSize(18);
    doc.text("Patient Report", 20, 35);

    doc.setFontSize(12);

    doc.text(`Token: ${patient.token}`, 20, 55);
    doc.text(`Name: ${patient.name}`, 20, 65);
    doc.text(`Age: ${patient.age}`, 20, 75);
    doc.text(`Gender: ${patient.gender}`, 20, 85);
    doc.text(`Phone: ${patient.phone}`, 20, 95);
    doc.text(`Symptoms: ${patient.symptoms}`, 20, 105);

    doc.text(
      `Doctor Notes: ${patient.notes || "N/A"}`,
      20,
      115
    );

    doc.text(
      `Medicine: ${patient.medicine || "N/A"}`,
      20,
      125
    );

    doc.text(
      `Dosage: ${patient.dosage || "N/A"}`,
      20,
      135
    );

    doc.text("Status: Completed", 20, 145);

    doc.text(
      `Generated On: ${new Date().toLocaleDateString()}`,
      20,
      160
    );

    doc.text(
      "Doctor Signature: ____________",
      20,
      180
    );

    doc.save(`${patient.name}_Report.pdf`);
  };

  const completeConsultation = () => {
    if (currentToken) {
      setCompletedPatients((prev) => [
        ...prev,
        {
          ...currentToken,
          status: "Completed",
          notes,
          medicine,
          dosage,
        },
      ]);
    }

    setNotes("");
    setMedicine("");
    setDosage("");

    if (queue.length > 0) {
      const nextPatient = {
        ...queue[0],
        status: "🔵 In Consultation",
      };

      setCurrentToken(nextPatient);
      setQueue(queue.slice(1));
    } else {
      setCurrentToken(null);
    }
  };

  return (
    <div>
      <h1>👨‍⚕️ Doctor Dashboard</h1>

      <h2>Current Patient</h2>

      {currentToken ? (
        <>
          <h3>Token #{currentToken.token}</h3>

          <h3>{currentToken.name}</h3>

          <p>
            <strong>Age:</strong> {currentToken.age}
          </p>

          <p>
            <strong>Gender:</strong> {currentToken.gender}
          </p>

          <p>
            <strong>Phone:</strong> {currentToken.phone}
          </p>

          <p>
            <strong>Symptoms:</strong> {currentToken.symptoms}
          </p>

          <p>
            <strong>Status:</strong> 🔵 In Consultation
          </p>

          <br />

          <textarea
            placeholder="Enter Consultation Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="4"
            cols="50"
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Medicine Name"
            value={medicine}
            onChange={(e) =>
              setMedicine(e.target.value)
            }
          />

          <br />
          <br />

          <input
            type="text"
            placeholder="Dosage (1-0-1)"
            value={dosage}
            onChange={(e) =>
              setDosage(e.target.value)
            }
          />

          <br />
          <br />

          <button onClick={completeConsultation}>
            Complete Consultation
          </button>
        </>
      ) : (
        <h3>No Patient Assigned</h3>
      )}

      <br />
      <br />

      <h2>Next Patient</h2>

      {queue.length > 0 ? (
        <div>
          <p>
            <strong>
              Token {queue[0].token} - {queue[0].name}
            </strong>
          </p>

          <p>
            Age: {queue[0].age}
          </p>

          <p>
            Gender: {queue[0].gender}
          </p>

          <p>
            Symptoms: {queue[0].symptoms}
          </p>

          <p>
            Status: 🟡 Waiting
          </p>
        </div>
      ) : (
        <p>No Patients Waiting</p>
      )}

      <br />
      <hr />
      <br />

      <h2>Completed Patients</h2>

      {completedPatients.length === 0 ? (
        <p>No Completed Consultations</p>
      ) : (
        completedPatients.map(
          (patient, index) => (
            <div key={index}>
              <h3>
                Token {patient.token} -{" "}
                {patient.name}
              </h3>

              <p>
                <strong>Age:</strong>{" "}
                {patient.age}
              </p>

              <p>
                <strong>Gender:</strong>{" "}
                {patient.gender}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {patient.phone}
              </p>

              <p>
                <strong>Symptoms:</strong>{" "}
                {patient.symptoms}
              </p>

              <p>
                <strong>Status:</strong> 🟢{" "}
                {patient.status}
              </p>

              <p>
                <strong>
                  Doctor Notes:
                </strong>{" "}
                {patient.notes}
              </p>

              <p>
                <strong>Medicine:</strong>{" "}
                {patient.medicine}
              </p>

              <p>
                <strong>Dosage:</strong>{" "}
                {patient.dosage}
              </p>

              <button
                onClick={() =>
                  downloadReport(patient)
                }
              >
                Download PDF Report
              </button>

              <hr />
            </div>
          )
        )
      )}
    </div>
  );
}

export default DoctorDashboard;