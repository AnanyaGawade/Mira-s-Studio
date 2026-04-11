import React, { useState } from "react";
import Wrapper from "../components/Wrapper";
import Navbar from "../components/Navbar";
import Card from "../components/Card";

function Assistant() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const send = () => {
    if(!input) return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <Wrapper>
      <Navbar active="Assistant" />

      <Card>
        {messages.map((m,i)=>(<p key={i}>{m}</p>))}

        <input className="form-control"
          value={input}
          onChange={(e)=>setInput(e.target.value)} />

        <button onClick={send}>Send</button>
      </Card>
    </Wrapper>
  );
}

export default Assistant;