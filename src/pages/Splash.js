import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/bg.jpg";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate("/onboarding1");
    }, 2000);
  }, []);

  return (
    <div style={{
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      color: "#2d1b2e"
    }}>
      <h1 style={{ fontSize: "36px", letterSpacing: "2px" }}>
        MIRA’S<br/>Hair & Beauty Studio
      </h1>

      <p style={{ marginTop: "20px" }}>
        “Your AI Beauty Assistant”
      </p>

      <p style={{ marginTop: "40px", fontSize: "12px" }}>
        Loading...
      </p>
    </div>
  );
}

export default Splash;