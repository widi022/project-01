import type { Review } from "@/lib/api";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";
import { SearchInput } from "@/components/book/BookFilterBar/SearchInput";
import { ReviewList } from "@/components/book/BookDetail/ReviewSection/ReviewList";

type ReviewsPageProps = {
  reviews: Review[];
  search: string;
  isLoading: boolean;
  isError: boolean;
  onSearchChange: (value: string) => void;
  onDelete: (reviewId: number) => void;
};

export function ReviewsPage({
  reviews,
  search,
  isLoading,
  isError,
  onSearchChange,
  onDelete,
}: ReviewsPageProps) {
  const filtered = reviews.filter((review) =>
    `${review.book?.title || ""} ${review.comment || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Reviews</h1>
      <div className="max-w-xl">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search Reviews"
        />
      </div>
      {isLoading ? (
        <Loading label="Loading reviews..." />
      ) : isError ? (
        <ErrorState message="Gagal memuat review" />
      ) : (
        <ReviewList reviews={filtered} onDelete={onDelete} />
      )}
    </section>
  );
}
