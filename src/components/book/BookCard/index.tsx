import { Card, CardContent } from "@/components/ui/card";
import type { Book } from "@/lib/api";
import { BookCardImage } from "./BookCardImage";
import { BookCardInfo } from "./BookCardInfo";

type BookCardProps = {
  book: Book;
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
  onDetail: (bookId: number) => void;
};

export function BookCard({ book, onDetail }: BookCardProps) {
  return (
    <Card
      role="button"
      tabIndex={0}
      className="gap-0 overflow-hidden rounded-lg border-0 py-0 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      onClick={() => onDetail(book.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onDetail(book.id);
        }
      }}
    >
      <BookCardImage book={book} />
      <CardContent className="p-4">
        <BookCardInfo book={book} />
      </CardContent>
    </Card>
  );
}
