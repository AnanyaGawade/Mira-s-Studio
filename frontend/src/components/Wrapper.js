import bg from "../assets/bg.jpg";

const Wrapper = ({ children }) => (
  <div style={{
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
    <div style={{ width: "100%", maxWidth: "400px", padding: "15px" }}>
      {children}
    </div>
  </div>
);

export default Wrapper;