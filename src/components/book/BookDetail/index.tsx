import type { Book } from "@/lib/api";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";
import { BookGrid } from "@/features/books/BookListPage/BookGrid";
import { BookDetailHeader } from "./BookDetailHeader";
import { BookDetailMeta } from "./BookDetailMeta";
import { BorrowButton } from "./BorrowButton";
import { ReviewSection } from "./ReviewSection";

type BookDetailProps = {
  book?: Book;
  relatedBooks: Book[];
  isLoading: boolean;
  isError: boolean;
  canReview: boolean;
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
  onReview: (star: number, comment: string) => void;
  onDetail: (bookId: number) => void;
};

export function BookDetail({
  book,
  relatedBooks,
  isLoading,
  isError,
  canReview,
  onBorrow,
  onCart,
  onReview,
  onDetail,
}: BookDetailProps) {
  if (isLoading) return <Loading label="Loading detail..." />;
  if (isError || !book) return <ErrorState message="Detail buku tidak ditemukan" />;

  return (
    <div className="space-y-12">
      <section className="space-y-6">
        <BookDetailHeader book={book} />
        <BookDetailMeta book={book} />
        <div className="max-w-3xl space-y-3">
          <h2 className="font-bold">Description</h2>
          <p className="leading-7 text-muted-foreground">
            {book.description ||
              "Discover this book and add it to your library list."}
          </p>
        </div>
        <BorrowButton book={book} onBorrow={onBorrow} onCart={onCart} />
      </section>
      <ReviewSection
        reviews={book.reviews || []}
        canReview={canReview}
        onReview={onReview}
      />
      <section className="space-y-5 border-t pt-10">
        <h2 className="text-2xl font-bold">Related Books</h2>
        <BookGrid
          books={relatedBooks.filter((item) => item.id !== book.id).slice(0, 5)}
          onBorrow={onBorrow}
          onCart={onCart}
          onDetail={onDetail}
        />
      </section>
    </div>
  );
}
