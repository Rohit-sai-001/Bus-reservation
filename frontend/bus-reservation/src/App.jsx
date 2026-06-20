import "./App.css";

import Navbar from "./components/Navbar";
import SearchBus from "./components/SearchBus";
import BusList from "./components/BusList";
import SeatBooking from "./components/SeatBooking";
import Footer from "./components/Footer";

import { useState } from "react";
import axios from "axios";

function App() {

  const [buses, setBuses] = useState([]);

  const [selectedBus, setSelectedBus] =
    useState(null);

  const searchBuses = async (from, to) => {

    try {

      const response = await axios.get(
        `http://localhost:5000/api/buses?from=${from}&to=${to}`
      );

      setBuses(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const fetchBuses = async () => {

    if (!selectedBus) return;

    try {

      const response = await axios.get(
        `http://localhost:5000/api/buses?from=${selectedBus.from}&to=${selectedBus.to}`
      );

      setBuses(response.data);

      const updatedBus = response.data.find(
        (bus) => bus._id === selectedBus._id
      );

      setSelectedBus(updatedBus);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      <Navbar />

      <div className="container">

        <h1>
          Bus Ticket Reservation System
        </h1>

        <SearchBus
          searchBuses={searchBuses}
        />

        <BusList
          buses={buses}
          setSelectedBus={setSelectedBus}
        />

        <SeatBooking
          selectedBus={selectedBus}
          fetchBuses={fetchBuses}
        />

      </div>

      <Footer />

    </div>
  );
}

export default App;