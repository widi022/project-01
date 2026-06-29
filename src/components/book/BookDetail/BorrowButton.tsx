import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Book } from "@/lib/api";

type BorrowButtonProps = {
  book: Book;
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
};

export function BorrowButton({ book, onBorrow, onCart }: BorrowButtonProps) {
  const disabled = (book.availableCopies ?? 0) <= 0;

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-full sm:w-44"
        onClick={() => onCart(book)}
      >
        <ShoppingBag className="size-4" />
        Add to Cart
      </Button>
      <Button
        type="button"
        disabled={disabled}
        className="h-11 rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0] sm:w-44"
        onClick={() => onBorrow(book)}
      >
        Borrow Book
      </Button>
    </div>
  );
}
