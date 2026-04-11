import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Card from "../components/Card";
import Navbar from "../components/Navbar";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/login");
  }, []);

  return (
    <Wrapper>
      <Navbar active="Home" />

      <Card style={{ marginTop: "10px" }}>
        <p>Hi, UserName</p>
        <b>Good Evening</b>
      </Card>

      <Card style={{ marginTop: "10px", textAlign: "center" }}>
        <h5>AI Beauty Assistant</h5>
        <p>"Ask me for style recommendations"</p>
        <button className="btn btn-secondary"
          onClick={()=>navigate("/assistant")}>
          Chat Now
        </button>
      </Card>

      <Card style={{ marginTop: "10px" }}>
        <h5>Services</h5>

        <div style={{ display:"flex", justifyContent:"space-between" }}>
          {["Hair Spa","Facial Glow","Botox"].map((s,i)=>(
            <div key={i}
              style={{ background:"#fff", padding:"10px", borderRadius:"10px", cursor:"pointer" }}
              onClick={()=>navigate(`/service-detail/${encodeURIComponent(s)}`)}>
              {s}
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: "10px" }}>
        <h5>Upcoming Appointment</h5>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <span>12 Mar</span>
          <span>4:30 PM</span>
          <span>Hair Styling</span>
        </div>
      </Card>

      <Card style={{ marginTop: "10px", textAlign:"center" }}
        onClick={()=>navigate("/history")}>
        <h5>Check Your Beauty History</h5>
      </Card>

    </Wrapper>
  );
}

export default Home;