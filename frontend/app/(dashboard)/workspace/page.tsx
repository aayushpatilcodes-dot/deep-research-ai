import { Sparkles } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";

export default function WorkspacePage() {
  return (
    <ComingSoon
      icon={Sparkles}
      title="Research Workspace"
      description="The live agent workflow visualization, streaming report draft, and source panel land once the LangGraph pipeline exists."
      phase="Phase 8 — Research Pipeline"
    />
  );
}
