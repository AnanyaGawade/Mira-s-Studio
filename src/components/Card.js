const Card = ({ children, style }) => (
  <div style={{
    background: "rgba(255,255,255,0.30)",
    backdropFilter: "blur(14px)",
    borderRadius: "22px",
    padding: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    color: "#2d1b2e",
    ...style
  }}>
    {children}
  </div>
);

export default Card;