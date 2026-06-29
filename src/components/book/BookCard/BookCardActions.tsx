import { Button } from "@/components/ui/button";
import type { Book } from "@/lib/api";

type BookCardActionsProps = {
  book: Book;
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
  onDetail: (bookId: number) => void;
};

export function BookCardActions({
  book,
  onBorrow,
  onCart,
  onDetail,
}: BookCardActionsProps) {
  const disabled = (book.availableCopies ?? 0) <= 0;

  return (
    <div className="grid grid-cols-[auto_1fr] gap-2">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Add to cart"
        onClick={() => onCart(book)}
      >
        <img src="/assets/icons/Bag.png" alt="" className="size-4" />
      </Button>
      <Button
        type="button"
        className="bg-[#1C65DA] text-white hover:bg-[#1556C0]"
        disabled={disabled}
        onClick={() => onBorrow(book)}
      >
        Borrow
      </Button>
      <Button
        type="button"
        variant="outline"
        className="col-span-2"
        onClick={() => onDetail(book.id)}
      >
        Detail
      </Button>
    </div>
  );
}
