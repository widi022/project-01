import type { Review } from "@/lib/api";
import { ReviewForm } from "./ReviewForm";
import { ReviewList } from "./ReviewList";

type ReviewSectionProps = {
  reviews: Review[];
  canReview: boolean;
  onReview: (star: number, comment: string) => void;
};

export function ReviewSection({
  reviews,
  canReview,
  onReview,
}: ReviewSectionProps) {
  return (
    <section className="space-y-5 border-t pt-10">
      <h2 className="text-2xl font-bold">Review</h2>
      {canReview && <ReviewForm onSubmit={onReview} />}
      <ReviewList reviews={reviews} />
    </section>
  );
}
