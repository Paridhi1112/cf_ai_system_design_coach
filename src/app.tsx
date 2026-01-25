import { useState, useEffect, useRef } from 'react';

function App() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("Connecting...");
  const ws = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

 
  // 1. Connect to WebSocket on load
  useEffect(() => {
    // We hardcoded the live URL, so we don't need 'protocol' or 'host' variables anymore
    ws.current = new WebSocket("wss://cf_ai_system_design_coach.paridhi-goyal1112.workers.dev/api/chat");

    ws.current.onopen = () => setStatus("Connected");
    ws.current.onmessage = (event) => {
      setMessages((prev) => [...prev, { role: "assistant", content: event.data }]);
    };
    ws.current.onclose = () => setStatus("Disconnected");

    return () => {
      ws.current?.close();
    };
  }, []);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  const sendMessage = () => {
    if (!input.trim() || !ws.current) return;
    
   
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    
  
    ws.current.send(input);
    setInput("");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <header style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px", marginBottom: "20px" }}>
        <h1>System Design Coach</h1>
        <div style={{ fontSize: "0.8rem", color: status === "Connected" ? "green" : "red" }}>
          Status: {status}
        </div>
      </header>

      <div style={{ 
        height: "500px", 
        border: "1px solid #eee", 
        borderRadius: "8px", 
        padding: "20px", 
        overflowY: "auto", 
        marginBottom: "20px",
        backgroundColor: "#f9f9f9"
      }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ 
            textAlign: msg.role === "user" ? "right" : "left", 
            marginBottom: "10px" 
          }}>
            <div style={{ 
              display: "inline-block", 
              padding: "10px 15px", 
              borderRadius: "15px", 
              backgroundColor: msg.role === "user" ? "#007bff" : "#fff",
              color: msg.role === "user" ? "#fff" : "#333",
              boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
              maxWidth: "70%"
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask a system design question..."
          style={{ flex: 1, padding: "12px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button 
          onClick={sendMessage}
          style={{ 
            padding: "12px 24px", 
            backgroundColor: "#007bff", 
            color: "white", 
            border: "none", 
            borderRadius: "4px", 
            cursor: "pointer" 
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;