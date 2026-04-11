import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function BeautyHistory() {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <div style={{ fontFamily: "'Playfair Display', serif" }}>

        {/* HEADER */}
        <Card style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 12px"
        }}>
          <span
            style={{
              cursor: "pointer",
              background: "#d1c4e9",
              padding: "5px 10px",
              borderRadius: "10px",
              fontSize: "14px"
            }}
            onClick={() => navigate(-1)}   // ✅ BACK WORKS
          >
            {"< Back"}
          </span>

          <h4 style={{ margin: 0 }}>Beauty History</h4>

          <div style={{ width: "50px" }} /> {/* spacing balance */}
        </Card>

        {/* HISTORY ITEMS */}
        <Card style={{ marginTop: "12px", textAlign: "center" }}>
          <h5>Hair Spa</h5>
        </Card>

        {/* You can extend later */}
        {/* Example:
        <Card style={{ marginTop: "10px" }}>
          <h5>Facial Glow</h5>
        </Card>
        */}

      </div>
    </Wrapper>
  );
}

export default BeautyHistory;