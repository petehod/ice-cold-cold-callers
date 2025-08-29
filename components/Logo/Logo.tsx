import { Snowflake } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Snowflake size={16} />
      <h1 className="text-lg font-bold">Ice Cold Cold Callers</h1>
    </div>
  );
}
