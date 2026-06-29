import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/common/EmptyState";
import type { Book } from "@/lib/api";

type CartPageProps = {
  items: Book[];
  onRemove: (bookId: number) => void;
  onCheckout: () => void;
};

export function CartPage({ items, onRemove, onCheckout }: CartPageProps) {
  if (!items.length) return <EmptyState message="Cart masih kosong" />;

  return (
    <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <h1 className="text-3xl font-bold">My Cart</h1>
        {items.map((book) => (
          <article key={book.id} className="flex gap-4 border-b pb-5">
            <img
              src={book.coverImage || "/assets/icons/Book.png"}
              alt={book.title}
              className="h-32 w-24 rounded-md object-cover"
            />
            <div className="flex-1 space-y-2">
              <span className="inline-flex rounded-md border px-2 py-1 text-sm font-medium">
                {book.category?.name || "Category"}
              </span>
              <h2 className="font-bold">{book.title}</h2>
              <p className="text-muted-foreground">{book.author?.name || "Author name"}</p>
              <button
                type="button"
                onClick={() => onRemove(book.id)}
                className="font-semibold text-[#D9206E]"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <Card className="h-fit rounded-lg border-0 shadow-sm">
        <CardContent className="space-y-5 p-5">
          <h2 className="font-bold">Loan Summary</h2>
          <div className="flex justify-between">
            <span>Total Book</span>
            <span className="font-bold">{items.length} Items</span>
          </div>
          <Button
            type="button"
            className="w-full rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0]"
            onClick={onCheckout}
          >
            Borrow Book
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
