import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";
import type { Book, Loan } from "@/lib/api";
import { formatDate } from "@/lib/api";

type MyLoansPageProps = {
  loans: Loan[];
  isLoading: boolean;
  isError: boolean;
  onReview: (book: Book) => void;
};

export function MyLoansPage({
  loans,
  isLoading,
  isError,
  onReview,
}: MyLoansPageProps) {
  if (isLoading) return <Loading label="Loading loans..." />;
  if (isError) return <ErrorState message="Gagal memuat daftar pinjaman" />;
  if (!loans.length) return <EmptyState message="Belum ada buku dipinjam" />;

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold">Borrowed List</h1>
      <div className="space-y-4">
        {loans.map((loan) => (
          <article key={loan.id} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
            <div className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="font-semibold">Status</span>
                <span className="rounded-md bg-[#079455]/10 px-3 py-1 text-sm font-semibold text-[#079455]">
                  {loan.displayStatus || loan.status}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold">Due Date</span>
                <span className="rounded-md bg-[#D9206E]/10 px-3 py-1 text-sm font-semibold text-[#D9206E]">
                  {formatDate(loan.dueAt)}
                </span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <img
                  src={loan.book?.coverImage || "/assets/icons/Book.png"}
                  alt={loan.book?.title || "Book"}
                  className="h-32 w-24 rounded-md object-cover"
                />
                <div className="space-y-2">
                  <span className="inline-flex rounded-md border px-2 py-1 text-sm font-medium">
                    {loan.book?.category?.name || "Category"}
                  </span>
                  <h2 className="font-bold">{loan.book?.title || "Book Name"}</h2>
                  <p className="text-muted-foreground">
                    {loan.book?.author?.name || "Author name"}
                  </p>
                  <p className="font-semibold">
                    {formatDate(loan.borrowedAt)} · Duration {loan.durationDays || 3} Days
                  </p>
                </div>
              </div>
              {loan.book && (
                <Button
                  type="button"
                  className="rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0] sm:w-48"
                  onClick={() => onReview(loan.book!)}
                >
                  <MessageSquare className="size-4" />
                  Give Review
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
