import axios from "axios";

function SeatBooking({ selectedBus, fetchBuses }) {

  if (!selectedBus) {
    return <p>Select a bus to book seats</p>;
  }

  const seats = Array.from(
    { length: 20 },
    (_, i) => i + 1
  );

  const bookSeat = async (seatNumber) => {

    try {

      await axios.post(
        `http://localhost:5000/api/buses/${selectedBus._id}/book`,
        {
          seatNumber,
        }
      );

      alert(`Seat ${seatNumber} booked`);

      fetchBuses();

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  const cancelSeat = async (seatNumber) => {

    try {

      await axios.post(
        `http://localhost:5000/api/buses/${selectedBus._id}/cancel`,
        {
          seatNumber,
        }
      );

      alert(`Seat ${seatNumber} cancelled`);

      fetchBuses();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="card">

      <h2>
        Seat Booking - {selectedBus.name}
      </h2>

      <div className="seat-container">

        {seats.map((seat) => {

          const isBooked =
            selectedBus.bookedSeats.includes(seat);

          return (
            <button
              key={seat}
              onClick={() =>
                isBooked
                  ? cancelSeat(seat)
                  : bookSeat(seat)
              }
              className={
                isBooked
                  ? "booked-seat"
                  : "seat"
              }
            >
              {seat}
            </button>
          );
        })}

      </div>

      <p>
        Green = Available
      </p>

      <p>
        Red = Booked (Click to Cancel)
      </p>

    </div>
  );
}

export default SeatBooking;