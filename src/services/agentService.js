import BugReportIcon from "@mui/icons-material/BugReport";
import ChecklistIcon from "@mui/icons-material/Checklist";
import ScienceIcon from "@mui/icons-material/Science";
import HealingIcon from "@mui/icons-material/Healing";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";

export const agents = [
  { id: 1, name: "Requirement Audit", icon: BugReportIcon },
  { id: 2, name: "Test Planning", icon: ChecklistIcon },
  { id: 3, name: "Test Cases", icon: ScienceIcon },
  { id: 4, name: "Healing", icon: HealingIcon },
  { id: 5, name: "Pipeline Audit", icon: IntegrationInstructionsIcon }
];
export const runAgent = async (agentId, input) => {

  return new Promise((resolve) => {

    setTimeout(() => {

      resolve({
        output: `Agent ${agentId} processed: ${input}`
      });

    }, 800);

  });

};