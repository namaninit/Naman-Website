// src/components/ChatBot.jsx
import React, { useState, useRef, useEffect } from "react";
import profile from "../profile";

function getBotReply(text) {
  const msg = text.toLowerCase();
  if (msg.includes("name")) return `My name is ${profile.name}`;
  if (msg.includes("intro")) return ` ${profile.introduction}`;
  if (msg.includes("age")) return `I am ${profile.age} years old.`;
  if (msg.includes("skills")) return `My skills: ${profile.skills.join(", ")}`;
  if (msg.includes("experience")) return `I have ${profile.experience} of experience.`;
  if (msg.includes("resume")) return `Here’s my resume: ${profile.resume}`;
  if (msg.includes("jobtitle")) return `My current job title: ${profile.jobtitle}`;
  if (msg.includes("hobbies")) return ` My hobbies: ${profile.hobbies}`;
  return "Sorry, I didn’t understand. Try asking about introduction , my age, my jobtitle, skills, resume , hobbies and etc";
}

export default function ChatBot() {
  const [open, setOpen] = useState(true);
  const [messages, setMessages] = useState([{ from: "bot", text: `Hi! I'm Naman Info Bot. Ask me about ${profile.name}.` }]);
  const [input, setInput] = useState("");
  const ref = useRef(null);

  useEffect(() => { if (ref.current) ref.current.scrollTop = ref.current.scrollHeight }, [messages]);

  function send(e) {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text: getBotReply(input) }]);
    }, 300);
    setInput("");
  }

  return (
    <div className={`chatbot ${open ? "open" : "closed"}`}>
      <div className="chatbot-header" onClick={() => setOpen(!open)}>
        <strong>AI Info Bot</strong> <button>{open ? "−" : "+"}</button>
      </div>
      {open && (
        <div className="chatbot-body">
          <div className="messages" ref={ref}>
            {messages.map((m, i) => <div key={i} className={`msg ${m.from}`}>{m.text}</div>)}
          </div>
          <form onSubmit={send} className="chat-form">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me something..." />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}
