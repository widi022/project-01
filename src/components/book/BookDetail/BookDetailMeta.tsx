import type { Book } from "@/lib/api";

type BookDetailMetaProps = {
  book: Book;
};

export function BookDetailMeta({ book }: BookDetailMetaProps) {
  const stats = [
    ["Page", book.publishedYear || 320],
    ["Stok", book.availableCopies ?? 0],
    ["Reviews", book.reviewCount ?? book.reviews?.length ?? 0],
  ];

  return (
    <div className="grid max-w-xl grid-cols-3 divide-x rounded-lg border">
      {stats.map(([label, value]) => (
        <div key={label} className="p-4">
          <p className="text-xl font-bold">{value}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      ))}
    </div>
  );
}
