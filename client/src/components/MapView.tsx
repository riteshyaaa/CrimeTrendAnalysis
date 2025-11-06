import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";

interface CrimeLocation {
  id: string;
  latitude: number;
  longitude: number;
  crimeType: string;
  location: string;
  date: string;
  severity: number;
}

interface MapViewProps {
  crimes: CrimeLocation[];
}

const customIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function MapView({ crimes }: MapViewProps) {
  const defaultCenter: [number, number] = crimes.length > 0
    ? [crimes[0].latitude, crimes[0].longitude]
    : [20.5937, 78.9629];

  return (
    <Card data-testid="card-map">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Crime Locations</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[500px] rounded-lg overflow-hidden">
          <MapContainer
            center={defaultCenter}
            zoom={5}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {crimes.map((crime) => (
              <Marker
                key={crime.id}
                position={[crime.latitude, crime.longitude]}
                icon={customIcon}
              >
                <Popup>
                  <div className="space-y-1" data-testid={`popup-crime-${crime.id}`}>
                    <p className="font-semibold">{crime.crimeType}</p>
                    <p className="text-sm text-muted-foreground">{crime.location}</p>
                    <p className="text-sm text-muted-foreground">{crime.date}</p>
                    <p className="text-sm">Severity: {crime.severity}/5</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
}
