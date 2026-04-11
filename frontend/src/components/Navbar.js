import { useNavigate } from "react-router-dom";
import Card from "./Card";

const Navbar = ({ active }) => {
  const navigate = useNavigate();

  return (
    <Card style={{ padding: "10px 12px" }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "14px"
      }}>
        {["Home","Services","Book","Assistant"].map((item,i)=>(
          <span
            key={i}
            style={{
              padding: "6px 10px",
              borderRadius: "12px",
              background: active === item ? "#d1c4e9" : "transparent",
              cursor: "pointer"
            }}
            onClick={()=>{
              if(item==="Home") navigate("/home");
              if(item==="Services") navigate("/services");
              if(item==="Book") navigate("/book");
              if(item==="Assistant") navigate("/assistant");
            }}
          >
            {item}
          </span>
        ))}

        <span
          style={{
            cursor:"pointer",
            fontSize:"18px",
            background:"#d1c4e9",
            padding:"6px 10px",
            borderRadius:"50%"
          }}
          onClick={()=>navigate("/profile")}
        >
          👩‍🦰
        </span>
      </div>
    </Card>
  );
};

export default Navbar;