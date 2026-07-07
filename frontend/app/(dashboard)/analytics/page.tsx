import { BarChart3 } from "lucide-react";

import { ComingSoon } from "@/components/coming-soon";

export default function AnalyticsPage() {
  return (
    <ComingSoon
      icon={BarChart3}
      title="Analytics"
      description="Session throughput, agent success rates, and provider usage/cost, once there's real pipeline activity to measure."
      phase="Phase 11 — Analytics"
    />
  );
}
