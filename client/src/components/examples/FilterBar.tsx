import FilterBar, { FilterState } from "../FilterBar";
import { useState } from "react";

export default function FilterBarExample() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    crimeType: "All",
    startDate: "",
    endDate: "",
    minSeverity: 1,
    maxSeverity: 5,
  });

  const handleFilterChange = (newFilters: FilterState) => {
    console.log("Filters changed:", newFilters);
    setFilters(newFilters);
  };

  return <FilterBar filters={filters} onFilterChange={handleFilterChange} />;
}
