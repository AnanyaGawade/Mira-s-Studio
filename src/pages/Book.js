import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function Book() {
  const navigate = useNavigate();

  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // ✅ Total Calculation
  useEffect(() => {
    const priceMap = {
      "Hair Services 1": 800,
      "Skin Treatment 1": 1500,
      "Nail Art 1": 500,
      "Makeup Service 1": 3000
    };

    let sum = 0;
    cart.forEach(s => (sum += priceMap[s] || 1000));
    setTotal(sum);
  }, [cart]);

  // ✅ Receive cart from previous page
  useEffect(() => {
    const state = window.history.state?.usr;
    if (state?.cart) setCart(state.cart);
  }, []);

  const confirmBooking = async () => {
    if (!selectedDate || !selectedTime) {
      alert("Select date & time");
      return;
    }

    try {
      const slotRes = await fetch(
        `http://localhost:5000/check-slot?date=${selectedDate}&time=${selectedTime}`
      );
      const slotData = await slotRes.json();

      if (!slotData.available) {
        alert("Slot Full");
        return;
      }

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          services: cart,
          date: selectedDate,
          time: selectedTime,
          total
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Booking Confirmed");

        await fetch("http://localhost:5000/send-sms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `New booking: ${cart.join(",")} on ${selectedDate} ${selectedTime}`
          })
        });

        navigate("/home");
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <Wrapper>
      <div style={{ fontFamily: "'Playfair Display', serif" }}>
        <Navbar active="Book" />

        <Card style={{ marginTop: "12px" }}>
          <h3>Book Appointment</h3>

          {/* CART */}
          <div>
            {cart.map((s, i) => (
              <div key={i}>{s}</div>
            ))}
          </div>

          {/* TOTAL */}
          <h5>Total: ₹{total}</h5>

          <input
            type="date"
            onChange={e => setSelectedDate(e.target.value)}
            className="form-control mb-2"
          />

          {["10AM", "11AM", "12PM", "1PM"].map((slot, i) => (
            <div
              key={i}
              onClick={() => setSelectedTime(slot)}
              style={{
                padding: "8px",
                margin: "5px",
                background: selectedTime === slot ? "#b39ddb" : "#eee",
                cursor: "pointer"
              }}
            >
              {slot}
            </div>
          ))}

          <button className="btn btn-dark w-100 mt-2" onClick={confirmBooking}>
            Confirm Booking
          </button>
        </Card>
      </div>
    </Wrapper>
  );
}

export default Book;