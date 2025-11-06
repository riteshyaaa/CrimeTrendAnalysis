import CrimeForm from "@/components/CrimeForm";
import { useLocation } from "wouter";

export default function AddCrime() {
  const [, setLocation] = useLocation();

  const handleSubmit = (data: any) => {
    console.log("New crime submitted:", data);
    alert(`Crime ${data.crimeType} reported for ${data.location} successfully!`);
    setLocation("/crimes");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-add-crime-title">Add Crime Record</h1>
        <p className="text-muted-foreground mt-1">
          Report a new crime incident with details
        </p>
      </div>

      <div className="max-w-3xl">
        <CrimeForm
          onSubmit={handleSubmit}
          onCancel={() => setLocation("/crimes")}
          submitLabel="Add Crime Record"
        />
      </div>
    </div>
  );
}
