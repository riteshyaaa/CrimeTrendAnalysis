import MapView from "../MapView";

export default function MapViewExample() {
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
  ];

  return <MapView crimes={mockCrimes} />;
}
