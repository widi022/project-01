export function ErrorState({ message }: { message?: string }) {
  if (!message) return null;
  return <div className="my-8 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{message}</div>;
}

