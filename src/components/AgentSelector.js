import React from "react";

const AgentSelector = ({ agents, selectedAgent, onChange }) => {

  return (
    <div>

      <label>Select Agent : </label>

      <select
        value={selectedAgent}
        onChange={(e) => onChange(e.target.value)}
      >

        {agents.map((agent) => (
          <option key={agent.id} value={agent.id}>
            {agent.name}
          </option>
        ))}

      </select>

    </div>
  );
};

export default AgentSelector;