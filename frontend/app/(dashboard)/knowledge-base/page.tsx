import { Database } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";

export default function KnowledgeBasePage() {
  return (
    <ComingSoon
      icon={Database}
      title="Knowledge Base"
      description="Upload documents or import a URL/YouTube video, then search across everything you've indexed, once the vector store and document loaders exist."
      phase="Phase 10 — Knowledge Base"
    />
  );
}
