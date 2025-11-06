import CrimeForm from "../CrimeForm";

export default function CrimeFormExample() {
  const handleSubmit = (data: any) => {
    console.log("Form submitted:", data);
    alert(`Crime ${data.crimeType} reported for ${data.location}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <CrimeForm onSubmit={handleSubmit} submitLabel="Add Crime Record" />
    </div>
  );
}
