function WaitingRoom({ queue, currentToken }) {
  return (
    <div>
      <h1>🪑 Patient Waiting Room</h1>

      <h2>Current Token Being Served</h2>

      {currentToken ? (
        <h3>
          Token #{currentToken.token} - {currentToken.name}
        </h3>
      ) : (
        <p>No token called yet</p>
      )}

      <h2>Patients Waiting</h2>

      <p>{queue.length}</p>

      <h2>Queue</h2>

      {queue.length === 0 ? (
        <p>No Patients Waiting</p>
      ) : (
        queue.map((patient) => (
          <p key={patient.token}>
            Token {patient.token} - {patient.name}
          </p>
        ))
      )}
    </div>
  );
}

export default WaitingRoom;