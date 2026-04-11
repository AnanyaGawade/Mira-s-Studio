import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Wrapper from "../components/Wrapper";
import Card from "../components/Card";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("https://mira-s-studio.onrender.com/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      navigate("/home");
    } else {
      alert(data.message);
    }
  };

  return (
    <Wrapper>
      <Card style={{ textAlign: "center" }}>
        <h5>WELCOME BACK</h5>

        <input
          placeholder="Email"
          className="form-control mt-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mt-2"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-dark w-100 mt-3" onClick={handleLogin}>
          Login
        </button>

        <p className="mt-2">Forget Password?</p>

        <button className="btn btn-light w-100">
          Continue with Google
        </button>

        <p className="mt-3">Don’t have an account?</p>

        <button className="btn btn-secondary"
          onClick={() => navigate("/signup")}>
          Sign Up
        </button>
      </Card>
    </Wrapper>
  );
}

export default Login;