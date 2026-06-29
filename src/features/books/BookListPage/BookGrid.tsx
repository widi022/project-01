import type { Book } from "@/lib/api";
import { BookCard } from "@/components/book/BookCard";
import { EmptyState } from "@/components/common/EmptyState";

type BookGridProps = {
  books: Book[];
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
  onDetail: (bookId: number) => void;
};

export function BookGrid({ books, onBorrow, onCart, onDetail }: BookGridProps) {
  if (!books.length) return <EmptyState message="Buku belum tersedia" />;

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onBorrow={onBorrow}
          onCart={onCart}
          onDetail={onDetail}
        />
      ))}
    </div>
  );
}
