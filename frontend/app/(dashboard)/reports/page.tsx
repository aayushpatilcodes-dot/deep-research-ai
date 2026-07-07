import { FileText } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";

export default function ReportsPage() {
  return (
    <ComingSoon
      icon={FileText}
      title="Reports"
      description="Finished, cited research reports will appear here, with export to Markdown, PDF, DOCX, and HTML."
      phase="Phase 8 — Research Pipeline"
    />
  );
}
