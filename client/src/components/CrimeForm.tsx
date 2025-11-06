import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

interface CrimeFormData {
  crimeType: string;
  date: string;
  location: string;
  latitude: string;
  longitude: string;
  description: string;
  severity: number;
}

interface CrimeFormProps {
  initialData?: Partial<CrimeFormData>;
  onSubmit: (data: CrimeFormData) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

const crimeTypes = ["Theft", "Assault", "Burglary", "Vandalism", "Other"];

export default function CrimeForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Submit",
}: CrimeFormProps) {
  const [formData, setFormData] = useState<CrimeFormData>({
    crimeType: initialData?.crimeType || "",
    date: initialData?.date || "",
    location: initialData?.location || "",
    latitude: initialData?.latitude || "",
    longitude: initialData?.longitude || "",
    description: initialData?.description || "",
    severity: initialData?.severity || 3,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card data-testid="card-crime-form">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          {initialData ? "Edit Crime Record" : "Add New Crime Record"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="crime-type">Crime Type *</Label>
              <Select
                value={formData.crimeType}
                onValueChange={(value) =>
                  setFormData({ ...formData, crimeType: value })
                }
                required
              >
                <SelectTrigger id="crime-type" data-testid="select-form-crime-type">
                  <SelectValue placeholder="Select crime type" />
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
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                data-testid="input-form-date"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                data-testid="input-form-location"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="latitude">Latitude *</Label>
              <Input
                id="latitude"
                type="number"
                step="any"
                placeholder="e.g., 19.076"
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                required
                data-testid="input-form-latitude"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="longitude">Longitude *</Label>
              <Input
                id="longitude"
                type="number"
                step="any"
                placeholder="e.g., 72.8777"
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                required
                data-testid="input-form-longitude"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Enter crime details"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
                data-testid="input-form-description"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Severity: {formData.severity}/5</Label>
              <Slider
                min={1}
                max={5}
                step={1}
                value={[formData.severity]}
                onValueChange={(value) =>
                  setFormData({ ...formData, severity: value[0] })
                }
                className="mt-2"
                data-testid="slider-form-severity"
              />
              <p className="text-sm text-muted-foreground mt-2">
                1 = Minor, 5 = Critical
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            {onCancel && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
            )}
            <Button type="submit" data-testid="button-submit-crime">
              {submitLabel}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
