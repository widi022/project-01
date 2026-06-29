import { Star } from "lucide-react";
import type { Book } from "@/lib/api";

type BookCardInfoProps = {
  book: Book;
};

export function BookCardInfo({ book }: BookCardInfoProps) {
  return (
    <div className="space-y-2">
      <div>
        <h3 className="line-clamp-1 text-sm font-semibold text-[#080b13]">
          {book.title}
        </h3>
        <p className="mt-2 line-clamp-1 text-xs text-slate-500">
          {book.author?.name || "Author name"}
        </p>
      </div>
      <div className="flex items-center text-xs font-medium text-[#080b13]">
        <span className="flex items-center gap-1">
          <Star className="size-4 fill-[#FDB022] text-[#FDB022]" />
          {book.rating?.toFixed?.(1) || "4.9"}
        </span>
      </div>
    </div>
  );
}
