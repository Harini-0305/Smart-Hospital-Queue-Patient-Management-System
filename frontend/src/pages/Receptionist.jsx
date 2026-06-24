import { useState } from "react";

function Receptionist({
  queue,
  setQueue,
  currentToken,
  setCurrentToken,
}) {
  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [priority, setPriority] = useState("Normal");

  const [nextToken, setNextToken] = useState(1);
  const [avgTime, setAvgTime] = useState(10);
  const [search, setSearch] = useState("");

  const addPatient = () => {
    if (!patientName.trim()) return;

    const newPatient = {
      token: nextToken,
      name: patientName,
      age,
      gender,
      phone,
      symptoms,
      priority,
      status: "🟡 Waiting",
    };

    if (priority === "Emergency") {
      setQueue([newPatient, ...queue]);
    } else {
      setQueue([...queue, newPatient]);
    }

    setNextToken(nextToken + 1);

    setPatientName("");
    setAge("");
    setGender("");
    setPhone("");
    setSymptoms("");
    setPriority("Normal");
  };

  const callNextToken = () => {
    if (queue.length === 0) return;

    const servingPatient = {
      ...queue[0],
      status: "🔵 In Consultation",
    };

    setCurrentToken(servingPatient);
    setQueue(queue.slice(1));
  };

  return (
    <div>
      <h1>🏥 Receptionist Dashboard</h1>

      <input
        type="text"
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) =>
          setPatientName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <select
        value={gender}
        onChange={(e) =>
          setGender(e.target.value)
        }
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <br />
      <br />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <br />
      <br />

      <textarea
        placeholder="Symptoms"
        value={symptoms}
        onChange={(e) =>
          setSymptoms(e.target.value)
        }
        rows="3"
        cols="35"
      />

      <br />
      <br />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
        }
      >
        <option value="Normal">Normal</option>
        <option value="Emergency">
          🚨 Emergency
        </option>
      </select>

      <br />
      <br />

      <button onClick={addPatient}>
        Add Patient
      </button>

      <br />
      <br />

      <h3>Average Consultation Time</h3>

      <input
        type="number"
        value={avgTime}
        onChange={(e) =>
          setAvgTime(Number(e.target.value))
        }
      />

      <hr />
<h2>📊 Analytics Dashboard</h2>

<p>
  👥 Total Patients Registered:{" "}
  {queue.length + (currentToken ? 1 : 0)}
</p>

<p>
  🚨 Emergency Patients:{" "}
  {
    queue.filter(
      (patient) =>
        patient.priority === "Emergency"
    ).length
  }
</p>

<p>
  🟡 Patients Waiting: {queue.length}
</p>

<p>
  🔵 Patient In Consultation:{" "}
  {currentToken ? 1 : 0}
</p>

<p>
  ⏳ Estimated Queue Time:{" "}
  {queue.length * avgTime} mins
</p>

<hr />
      <h2>Current Token Being Served</h2>

      {currentToken ? (
        <>
          <h3>
            Token #{currentToken.token} -{" "}
            {currentToken.name}
          </h3>

          <p>Age: {currentToken.age}</p>
          <p>Gender: {currentToken.gender}</p>
          <p>Phone: {currentToken.phone}</p>
          <p>Symptoms: {currentToken.symptoms}</p>

          <p>
            Priority:{" "}
            {currentToken.priority ===
            "Emergency"
              ? "🚨 Emergency"
              : "Normal"}
          </p>

          <p>
            Status: {currentToken.status}
          </p>
        </>
      ) : (
        <p>No token called yet</p>
      )}

      <h2>Queue Statistics</h2>

      <p>
        Total Patients Waiting: {queue.length}
      </p>

      <p>
        Estimated Total Wait Time:
        {" "}
        {queue.length * avgTime} mins
      </p>

      <h3>Search Patient</h3>

      <input
        type="text"
        placeholder="Search by Name or Phone"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <br />
      <br />

      <h2>Current Queue</h2>

      {queue.length === 0 ? (
        <p>No Patients Waiting</p>
      ) : (
        queue
          .filter(
            (patient) =>
              patient.name
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                ) ||
              patient.phone.includes(search)
          )
          .map((patient, index) => (
            <div key={patient.token}>
              <p>
                <strong>
                  Token {patient.token} -{" "}
                  {patient.name}
                </strong>
              </p>

              <p>Age: {patient.age}</p>
              <p>Gender: {patient.gender}</p>
              <p>Phone: {patient.phone}</p>
              <p>
                Symptoms:
                {" "}
                {patient.symptoms}
              </p>

              <p>
                Priority:
                {" "}
                {patient.priority ===
                "Emergency"
                  ? "🚨 Emergency"
                  : "Normal"}
              </p>

              <p>
                Status: {patient.status}
              </p>

              <p>
                Wait Time:
                {" "}
                {index * avgTime} mins
              </p>

              <hr />
            </div>
          ))
      )}

      <br />

      <button onClick={callNextToken}>
        Call Next Token
      </button>
    </div>
  );
}

export default Receptionist;