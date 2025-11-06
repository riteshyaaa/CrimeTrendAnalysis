import StatsCard from "../StatsCard";
import { Activity, AlertTriangle, MapPin, TrendingUp } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="Total Crimes"
        value="1,234"
        icon={Activity}
        description="+12% from last month"
      />
      <StatsCard
        title="High Severity"
        value="89"
        icon={AlertTriangle}
        description="Severity level 4-5"
      />
      <StatsCard
        title="Locations"
        value="45"
        icon={MapPin}
        description="Active areas"
      />
      <StatsCard
        title="This Week"
        value="127"
        icon={TrendingUp}
        description="+8% increase"
      />
    </div>
  );
}
