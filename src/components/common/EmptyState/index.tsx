export function EmptyState({ message = "Data belum tersedia." }: { message?: string }) {
  return <div className="my-8 rounded-xl border bg-slate-50 p-4 text-slate-500">{message}</div>;
}

