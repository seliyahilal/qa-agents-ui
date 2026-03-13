import React from "react";
import { Paper } from "@mui/material";

const ResultPanel = ({ result }) => {

  return (
    <Paper elevation={3} style={{ padding: 20 }}>

      <h3>Agent Result</h3>

      <pre>
        {JSON.stringify(result, null, 2)}
      </pre>

    </Paper>
  );
};

export default ResultPanel;