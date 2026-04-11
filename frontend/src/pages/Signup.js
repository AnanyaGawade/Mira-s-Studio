import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Card from "../components/Card";

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const res = await fetch("https://mira-s-studio.onrender.com/signup",  {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Account created");
      navigate("/login");
    } else {
      alert(data.message);
    }
  };

  return (
    <Wrapper>
      <Card>
        <h4>Create Account</h4>

        <input className="form-control mt-2"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)} />

        <input className="form-control mt-2"
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)} />

        <button className="btn btn-dark w-100 mt-3"
          onClick={handleSignup}>
          Sign Up
        </button>
      </Card>
    </Wrapper>
  );
}

export default Signup;