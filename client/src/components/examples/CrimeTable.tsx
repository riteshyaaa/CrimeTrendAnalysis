import CrimeTable from "../CrimeTable";

export default function CrimeTableExample() {
  const mockCrimes = Array.from({ length: 25 }, (_, i) => ({
    id: `crime-${i + 1}`,
    crimeType: ["Theft", "Assault", "Burglary", "Vandalism"][i % 4],
    date: new Date(2025, 9, 21 - i).toISOString(),
    location: ["Mumbai", "Delhi", "Chennai", "Bangalore"][i % 4],
    severity: (i % 5) + 1,
    description: `Crime incident ${i + 1} - details about what happened`,
  }));

  const handleEdit = (id: string) => {
    console.log("Edit crime:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete crime:", id);
  };

  return <CrimeTable crimes={mockCrimes} onEdit={handleEdit} onDelete={handleDelete} />;
}
