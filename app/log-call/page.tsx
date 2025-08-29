import LogCallForm from "@/components/log-call-form";

export default function LogCallPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Log a New Call</h1>
        <p className="text-gray-600">
          Track your cold call details and outcomes
        </p>
      </div>
      <LogCallForm />
    </div>
  );
}
