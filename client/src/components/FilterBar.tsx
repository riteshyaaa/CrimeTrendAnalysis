import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Search, X } from "lucide-react";

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
  filters: FilterState;
}

export interface FilterState {
  search: string;
  crimeType: string;
  startDate: string;
  endDate: string;
  minSeverity: number;
  maxSeverity: number;
}

const crimeTypes = ["All", "Theft", "Assault", "Burglary", "Vandalism", "Other"];

export default function FilterBar({ onFilterChange, filters }: FilterBarProps) {
  const handleClear = () => {
    onFilterChange({
      search: "",
      crimeType: "All",
      startDate: "",
      endDate: "",
      minSeverity: 1,
      maxSeverity: 5,
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label htmlFor="search">Search</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search location..."
                className="pl-9"
                value={filters.search}
                onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="crime-type">Crime Type</Label>
            <Select
              value={filters.crimeType}
              onValueChange={(value) => onFilterChange({ ...filters, crimeType: value })}
            >
              <SelectTrigger id="crime-type" data-testid="select-crime-type">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {crimeTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="start-date">Start Date</Label>
            <Input
              id="start-date"
              type="date"
              value={filters.startDate}
              onChange={(e) => onFilterChange({ ...filters, startDate: e.target.value })}
              data-testid="input-start-date"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="end-date">End Date</Label>
            <Input
              id="end-date"
              type="date"
              value={filters.endDate}
              onChange={(e) => onFilterChange({ ...filters, endDate: e.target.value })}
              data-testid="input-end-date"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Severity Range: {filters.minSeverity} - {filters.maxSeverity}</Label>
            <Slider
              min={1}
              max={5}
              step={1}
              value={[filters.minSeverity, filters.maxSeverity]}
              onValueChange={(value) =>
                onFilterChange({ ...filters, minSeverity: value[0], maxSeverity: value[1] })
              }
              className="mt-2"
              data-testid="slider-severity"
            />
          </div>

          <div className="flex items-end md:col-span-2 gap-2">
            <Button
              variant="outline"
              onClick={handleClear}
              className="w-full"
              data-testid="button-clear-filters"
            >
              <X className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
