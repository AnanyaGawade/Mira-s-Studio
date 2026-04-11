import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function Profile() {
  //const navigate = useNavigate();

  return (
    <Wrapper>
      <div style={{ fontFamily: "'Playfair Display', serif" }}>

        {/* NAVBAR */}
        <Navbar active="Profile" />
        
        {/* TITLE */}
        <Card style={{ marginTop: "12px", textAlign: "center" }}>
          <h3 style={{ margin: 0 }}>Profile</h3>
        </Card>

        {/* PROFILE DETAILS */}
        <Card style={{ marginTop: "12px" }}>
          <div style={{ textAlign: "center", marginBottom: "10px" }}>
            <div style={{ fontSize: "50px" }}>👩‍🦰</div>
            <h5 style={{ margin: "5px 0" }}>User Name</h5>
            <p style={{ fontSize: "13px", opacity: 0.7 }}>user@email.com</p>
          </div>

          <div style={{ marginTop: "10px" }}>
            {[
              "Edit Profile",
              "My Appointments",
              "Payment Methods",
              "Settings",
              "Logout"
            ].map((item,i)=>(
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,0.6)",
                  padding: "10px",
                  borderRadius: "10px",
                  marginTop: "8px",
                  cursor: "pointer"
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

      </div>
    </Wrapper>
  );
}

export default Profile;