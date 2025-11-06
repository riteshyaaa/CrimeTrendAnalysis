import { Activity, AlertTriangle, MapPin, TrendingUp } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import Charts from "@/components/Charts";
import MapView from "@/components/MapView";

export default function Dashboard() {
  const trendData = [
    { date: "Oct 15", count: 12 },
    { date: "Oct 16", count: 19 },
    { date: "Oct 17", count: 15 },
    { date: "Oct 18", count: 22 },
    { date: "Oct 19", count: 18 },
    { date: "Oct 20", count: 25 },
    { date: "Oct 21", count: 20 },
  ];

  const typeData = [
    { type: "Theft", count: 450 },
    { type: "Assault", count: 280 },
    { type: "Burglary", count: 195 },
    { type: "Vandalism", count: 165 },
    { type: "Other", count: 144 },
  ];

  const mockCrimes = [
    {
      id: "1",
      latitude: 19.076,
      longitude: 72.8777,
      crimeType: "Theft",
      location: "Mumbai",
      date: "2025-10-21",
      severity: 2,
    },
    {
      id: "2",
      latitude: 28.7041,
      longitude: 77.1025,
      crimeType: "Assault",
      location: "Delhi",
      date: "2025-10-20",
      severity: 3,
    },
    {
      id: "3",
      latitude: 13.0827,
      longitude: 80.2707,
      crimeType: "Burglary",
      location: "Chennai",
      date: "2025-10-19",
      severity: 4,
    },
    {
      id: "4",
      latitude: 12.9716,
      longitude: 77.5946,
      crimeType: "Vandalism",
      location: "Bangalore",
      date: "2025-10-18",
      severity: 2,
    },
    {
      id: "5",
      latitude: 22.5726,
      longitude: 88.3639,
      crimeType: "Theft",
      location: "Kolkata",
      date: "2025-10-17",
      severity: 3,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of crime statistics and trends
        </p>
      </div>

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

      <Charts trendData={trendData} typeData={typeData} />

      <MapView crimes={mockCrimes} />
    </div>
  );
}
