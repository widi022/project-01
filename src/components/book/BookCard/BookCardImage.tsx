import type { Book } from "@/lib/api";

type BookCardImageProps = {
  book: Book;
};

export function BookCardImage({ book }: BookCardImageProps) {
  return (
    <div className="aspect-[3/4] overflow-hidden bg-[#F6F9FE]">
      <img
        src={book.coverImage || "/assets/icons/Book.png"}
        alt={book.title}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
