import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";

function ServiceDetail() {
  const navigate = useNavigate();
  const { name } = useParams();

  const [data, setData] = useState(null);
  const serviceName = decodeURIComponent(name);
  const API = "https://mira-s-studio.onrender.com";

  useEffect(() => {
    fetch(`${API}/service/${encodeURIComponent(serviceName)}`)
      .then(res => res.json())
      .then(setData)
      .catch(() => {
        setData({
          name: serviceName,
          duration: 60,
          price: 3000,
          description: "Nourishing spa for damaged hair",
          category: "Hair"
        });
      });
  }, []);

  if (!data) return <Wrapper>Loading...</Wrapper>;

  return (
    <Wrapper>
      <Navbar />

      {/* Back */}
      <div style={styles.backBtn} onClick={() => navigate(-1)}>
        &lt; Back
      </div>

      {/* Image */}
      <div style={styles.image}></div>

      {/* Service Info */}
      <div style={styles.card}>
        <h4>{data.name}</h4>
        <p>⭐ 4.8 (230 reviews)</p>
      </div>

      <div style={styles.card}>
        <p>Duration: {data.duration} mins</p>
        <p>Price: ₹{data.price}</p>
      </div>

      <div style={styles.card}>
        <b>Description:</b>
        <p>{data.description}</p>
      </div>

      <div style={styles.card}>
        <b>AI Suggestion:</b>
        <p>"Recommended based on your {data.category.toLowerCase()} needs."</p>
      </div>

      {/* Button */}
      <button
        style={styles.bookBtn}
        onClick={() =>
          navigate("/book", { state: { cart: [data.name] } })
        }
      >
        Book Appointment
      </button>
    </Wrapper>
  );
}

const styles = {
  backBtn: {
    background: "#d8c7ef",
    padding: "8px",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer"
  },
  image: {
    height: "180px",
    background:
      "url('https://images.unsplash.com/photo-1552693673-1bf958298935') center/cover",
    borderRadius: "15px",
    marginTop: "10px"
  },
  card: {
    background: "#e6dbf5",
    padding: "12px",
    borderRadius: "15px",
    marginTop: "10px",
    textAlign: "center"
  },
  bookBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "15px",
    border: "none",
    background: "#cbb6e3",
    marginTop: "15px",
    fontWeight: "600"
  }
};

export default ServiceDetail;