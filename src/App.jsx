import "./app.css";
import { useState } from "react";
import * as webllm from "@mlc-ai/web-llm"

function App() {

  const [messages, setMessages] = useState([
    {
      role: "model",
      content: "Hello, how can I help you?"
    },
    {
      role: "user",
      content: "Hello, how are you?"
    },
    {
      role: "model",
      content: "I am fine, thank you!"
    },
    {
      role: "user",
      content: "What is your name?"
    },
    {
      role: "model",
      content: "My name is ChatGPT!"
    }
  ]);

  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { role: "user", content: inputValue }]);
      setInputValue("");
    }
  };


  const selectedModel = "Llama-3.1-8B-Instruct-q4f32_1-MLC";

const engine = await CreateMLCEngine(
  selectedModel,
  { initProgressCallback: initProgressCallback }, // engineConfig
); 

import { useState, useEffect } from "react";

const [count, setCount] = useState(0);

const [messages, setMessages] = useState([
  // your messages here
]);

const [engine, setEngine] = useState(null);

useEffect(() => {
  const selectedModel = "Llama-3.1-8B-Instruct-q4f32_1-MLC";

  webllm.CreateMLCEngine(
    selectedModel,
    {
      initProgressCallback: (initProgress) => {
        console.log("initProgress", initProgress);
      }
    }
  ).then((engine) => {
    setEngine(engine);
  });

}, []);




  return (
    <main>
      <section>

        <div className="conversation-area">

          <div className="messages">
            {
              messages.map((message, index) => (
                <div className={`message ${message.role}`} key={index}>
                  {message.content}
                </div>
              ))
            }
          </div>

          <div className="input-area">
            <input
              type="text"
              placeholder="Message LLM"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>send</button>
          </div>

        </div>

      </section>
    </main>
  );
}

export default App;