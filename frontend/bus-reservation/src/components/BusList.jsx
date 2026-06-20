function BusList({ buses, setSelectedBus }) {
  return (
    <div className="card">
      <h2>Available Buses</h2>

      {buses.length === 0 ? (
        <p>No buses found</p>
      ) : (
        buses.map((bus) => (
          <div className="bus-card" key={bus._id}>
            <h3>{bus.name}</h3>

            <p>
              {bus.from} → {bus.to}
            </p>

            <p>
              Departure: {bus.departureTime}
            </p>

            <p>₹{bus.price}</p>

            <button
              onClick={() => setSelectedBus(bus)}
            >
              Book Seat
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BusList;