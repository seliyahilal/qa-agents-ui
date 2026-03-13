import React, { useState } from "react";
import { Button, TextField, Paper } from "@mui/material";

const AgentRunner = ({ agentName, onRun }) => {

  const [input, setInput] = useState("");

  const handleRun = () => {
    onRun(input);
  };

  return (

    <Paper
      elevation={3}
      style={{
        padding: 30,
        marginBottom: 20
      }}
    >

      <h2>{agentName}</h2>

      <TextField
        fullWidth
        multiline
        rows={5}
        label="Enter Input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Button
        variant="contained"
        color="primary"
        style={{ marginTop: 20 }}
        onClick={handleRun}
      >
        Run Agent
      </Button>

    </Paper>

  );
};

export default AgentRunner;