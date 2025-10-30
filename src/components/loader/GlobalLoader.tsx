import { Loader2 } from "lucide-react";

export default function GlobalLoader() {
  return (
    <div className="text-center text-2xl font-bold  h-screen flex items-center justify-center gap-2">
      <Loader2 className="w-10 h-10 animate-spin text-primary" />
      <span className="text-2xl font-bold">Loading...</span>
    </div>
  );
}
