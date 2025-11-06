import { useState } from "react";
import FilterBar, { FilterState } from "@/components/FilterBar";
import CrimeTable from "@/components/CrimeTable";

export default function Crimes() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    crimeType: "All",
    startDate: "",
    endDate: "",
    minSeverity: 1,
    maxSeverity: 5,
  });

  const mockCrimes = Array.from({ length: 25 }, (_, i) => ({
    id: `crime-${i + 1}`,
    crimeType: ["Theft", "Assault", "Burglary", "Vandalism", "Other"][i % 5],
    date: new Date(2025, 9, 21 - i).toISOString(),
    location: ["Mumbai", "Delhi", "Chennai", "Bangalore", "Kolkata"][i % 5],
    severity: (i % 5) + 1,
    description: `Crime incident ${i + 1} - ${["Wallet stolen from pocket", "Minor street fight", "House break-in", "Property damage", "Vehicle theft"][i % 5]}`,
  }));

  const filteredCrimes = mockCrimes.filter((crime) => {
    const matchesSearch = crime.location.toLowerCase().includes(filters.search.toLowerCase());
    const matchesType = filters.crimeType === "All" || crime.crimeType === filters.crimeType;
    const matchesSeverity = crime.severity >= filters.minSeverity && crime.severity <= filters.maxSeverity;
    
    let matchesDate = true;
    if (filters.startDate) {
      matchesDate = matchesDate && new Date(crime.date) >= new Date(filters.startDate);
    }
    if (filters.endDate) {
      matchesDate = matchesDate && new Date(crime.date) <= new Date(filters.endDate);
    }

    return matchesSearch && matchesType && matchesSeverity && matchesDate;
  });

  const handleEdit = (id: string) => {
    console.log("Edit crime:", id);
    alert(`Edit functionality would open a dialog for crime ${id}`);
  };

  const handleDelete = (id: string) => {
    console.log("Delete crime:", id);
    if (confirm(`Are you sure you want to delete crime ${id}?`)) {
      alert(`Crime ${id} would be deleted`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-crimes-title">Crime Records</h1>
        <p className="text-muted-foreground mt-1">
          Browse, filter, and manage all crime records
        </p>
      </div>

      <FilterBar filters={filters} onFilterChange={setFilters} />

      <CrimeTable crimes={filteredCrimes} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
