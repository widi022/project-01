import { Star } from "lucide-react";
import type { Book } from "@/lib/api";

type BookDetailHeaderProps = {
  book: Book;
};

export function BookDetailHeader({ book }: BookDetailHeaderProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-lg bg-[#F6F9FE] shadow-sm">
        <img
          src={book.coverImage || "/assets/icons/Book.png"}
          alt={book.title}
          className="aspect-[3/4] w-full object-cover"
        />
      </div>
      <div className="space-y-5">
        <span className="inline-flex rounded-md border px-3 py-1 text-sm font-medium">
          {book.category?.name || "Category"}
        </span>
        <div>
          <h1 className="text-3xl font-bold">{book.title}</h1>
          <p className="mt-2 text-muted-foreground">
            {book.author?.name || "Author name"}
          </p>
        </div>
        <span className="flex items-center gap-1 font-semibold">
          <Star className="size-5 fill-[#FDB022] text-[#FDB022]" />
          {book.rating?.toFixed?.(1) || "4.9"}
        </span>
      </div>
    </div>
  );
}
