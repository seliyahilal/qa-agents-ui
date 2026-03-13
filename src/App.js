import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

import { agents } from "./services/agentService";

import "./App.css";

function App() {

  const [selectedAgent, setSelectedAgent] = useState(1);

  const currentAgent =
    agents.find(a => a.id === selectedAgent);

  return (

    <div className="layout">

      <Sidebar
        agents={agents}
        selectedAgent={selectedAgent}
        onSelect={setSelectedAgent}
      />

      <ChatWindow
        agentName={currentAgent.name}
      />

    </div>

  );

}

export default App;