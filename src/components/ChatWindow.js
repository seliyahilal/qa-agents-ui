import React, { useState, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

const ChatWindow = ({ agentName }) => {

    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [typing, setTyping] = useState(false);

    useEffect(() => {
        setMessages([]);
    }, [agentName]);

    const streamResponse = async (updatedMessages, userInput) => {

        setTyping(true);

        let result = "";
        const agentText =
            `${agentName} processed your request:\n\n"${userInput}"`;

        const voices = window.speechSynthesis.getVoices();
        voices.forEach((voice, i) => {
            console.log(i, voice.name, voice.lang);
        });

        const speech = new SpeechSynthesisUtterance(agentText);
        speech.lang = "en-US";
        speech.voice = voices.find((v) => v.name.includes("Google हिन्दी")) || null;
        //speech.voice = voices.find((v) => v.name.includes("Google UK English Male")) || null;
        // speech.voice = voices.find((v) => v.name.includes("Microsoft David - English (United States")) || null;
        window.speechSynthesis.speak(speech);


        for (let char of agentText) {
            result += char;
            await new Promise((r) => setTimeout(r, 20));
            setMessages([
                ...updatedMessages,
                {
                    role: "agent",
                    text: result
                }
            ]);

        }
        setTyping(false);
    };
    const runAgent = async () => {
        if (!input) return;
        const userMessage = {
            role: "user",
            text: input
        };

        const updated = [...messages, userMessage];
        setMessages(updated);
        const userInput = input;
        setInput("");
        await streamResponse(updated, userInput);
    };

    return (
        <div className="chat-container">
            <h3>{agentName}</h3>
            <div className="chat-window">
                {messages.map((m, i) => (
                    <ChatMessage key={i} message={m} />
                ))}
                {typing && <TypingIndicator />}
            </div>

            <div className="chat-input">

                {/* <input
          value={input}
          placeholder="Ask agent..."
          onChange={(e) => setInput(e.target.value)}
        /> */}
                <textarea
                    value={input}
                    placeholder="Ask agent..."
                    rows="2"
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            runAgent();
                        }
                    }}
                />
                <button onClick={runAgent}>
                    Run
                </button>
            </div>
        </div>
    );
};

export default ChatWindow;