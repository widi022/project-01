import { Star } from "lucide-react";
import type { Review } from "@/lib/api";
import { formatDate } from "@/lib/api";
import { EmptyState } from "@/components/common/EmptyState";

type ReviewListProps = {
  reviews: Review[];
  onDelete?: (reviewId: number) => void;
};

export function ReviewList({ reviews, onDelete }: ReviewListProps) {
  if (!reviews.length) return <EmptyState message="Belum ada review" />;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {reviews.map((review) => (
        <article key={review.id} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold">{review.user?.name || "John Doe"}</h3>
              <p className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</p>
            </div>
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(review.id)}
                className="text-sm font-semibold text-[#D9206E]"
              >
                Delete
              </button>
            )}
          </div>
          <div className="mt-4 flex">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className={`size-4 ${
                  index < review.star
                    ? "fill-[#FDB022] text-[#FDB022]"
                    : "fill-slate-200 text-slate-200"
                }`}
              />
            ))}
          </div>
          <p className="mt-3 text-sm leading-6">{review.comment || "-"}</p>
        </article>
      ))}
    </div>
  );
}
