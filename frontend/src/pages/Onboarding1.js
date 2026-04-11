import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Card from "../components/Card";

function Onboarding1() {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <div style={{ textAlign: "center", position: "relative" }}>

        {/* SKIP */}
        <div style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          background: "rgba(0,0,0,0.4)",
          color: "#fff",
          padding: "5px 10px",
          borderRadius: "10px",
          cursor: "pointer"
        }}
        onClick={() => navigate("/login")}
        >
          Skip
        </div>

        {/* IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
          alt="beauty"
          style={{
            width: "100%",
            borderRadius: "20px",
            marginTop: "40px"
          }}
        />

        {/* TEXT */}
        <Card style={{ marginTop: "15px" }}>
          <h5>Personalized Beauty Powered by AI</h5>
          <p style={{ fontSize: "14px" }}>
            Discover styles, treatments & care plans curated just for you.
          </p>
        </Card>

        {/* DOTS */}
        <div style={{ marginTop: "10px" }}>
          <span>● ○ ○</span>
        </div>

        {/* BUTTON */}
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/onboarding2")}
        >
          Next
        </button>

      </div>
    </Wrapper>
  );
}

export default Onboarding1;