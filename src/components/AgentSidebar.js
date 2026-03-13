import React from "react";
import { List, ListItemButton, ListItemText, Paper } from "@mui/material";

const AgentSidebar = ({ agents, selectedAgent, onSelect }) => {

  return (
    <Paper elevation={3} style={{ width: 250, height: "100vh" }}>

      <h3 style={{ padding: 20 }}>QA Agents</h3>

      <List>

        {agents.map((agent) => (

          <ListItemButton
            key={agent.id}
            selected={selectedAgent === agent.id}
            onClick={() => onSelect(agent.id)}
          >

            <ListItemText primary={agent.name} />

          </ListItemButton>

        ))}

      </List>

    </Paper>
  );
};

export default AgentSidebar;