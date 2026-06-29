import { Loader2 } from "lucide-react";

export function Loading({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="my-8 flex items-center gap-2 text-slate-500">
      <Loader2 className="size-5 animate-spin" />
      {label}
    </div>
  );
}

