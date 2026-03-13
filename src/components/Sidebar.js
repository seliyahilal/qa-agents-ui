import React from "react";

const Sidebar = ({ agents, selectedAgent, onSelect }) => {

  return (
    <div className="sidebar">

      {agents.map((agent) => {

        const Icon = agent.icon;

        return (
          <div
            key={agent.id}
            className={
              selectedAgent === agent.id
                ? "agent active"
                : "agent"
            }
            onClick={() => onSelect(agent.id)}
          >

            <Icon style={{ marginRight: 10 }} />

            {agent.name}

          </div>
        );

      })}

    </div>
  );

};

export default Sidebar;