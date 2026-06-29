import { FormEvent } from "react";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Book, User } from "@/lib/api";

type CheckoutPageProps = {
  user: User;
  items: Book[];
  onConfirm: (days: number) => void;
};

export function CheckoutPage({ user, items, onConfirm }: CheckoutPageProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onConfirm(Number(form.get("days") || 3));
  }

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_420px]">
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <div className="space-y-4">
          <h2 className="text-xl font-bold">User Information</h2>
          {[
            ["Name", user.name],
            ["Email", user.email],
            ["Nomor Handphone", user.phone || "-"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between border-b py-3">
              <span>{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Book List</h2>
          {items.map((book) => (
            <div key={book.id} className="flex gap-4">
              <img
                src={book.coverImage || "/assets/icons/Book.png"}
                alt={book.title}
                className="h-28 w-20 rounded-md object-cover"
              />
              <div>
                <span className="inline-flex rounded-md border px-2 py-1 text-sm font-medium">
                  {book.category?.name || "Category"}
                </span>
                <h3 className="mt-2 font-bold">{book.title}</h3>
                <p className="text-muted-foreground">{book.author?.name || "Author name"}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Card className="h-fit rounded-lg border-0 shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-xl font-bold">Complete Your Borrow Request</h2>
            <label className="block space-y-2">
              <span className="font-semibold">Borrow Date</span>
              <span className="flex h-11 items-center justify-between rounded-lg border px-3">
                {new Intl.DateTimeFormat("id-ID").format(new Date())}
                <CalendarDays className="size-4" />
              </span>
            </label>
            <fieldset className="space-y-3">
              <legend className="font-semibold">Borrow Duration</legend>
              {[3, 5, 10].map((days) => (
                <label key={days} className="flex items-center gap-3">
                  <input name="days" type="radio" value={days} defaultChecked={days === 3} />
                  {days} Days
                </label>
              ))}
            </fieldset>
            <div className="rounded-lg bg-[#F6F9FE] p-4">
              <p className="font-semibold">Return Date</p>
              <p className="mt-2 text-sm">
                Please return the book before the selected due date.
              </p>
            </div>
            <label className="flex gap-3">
              <input type="checkbox" required />
              I agree to return the book(s) before the due date.
            </label>
            <label className="flex gap-3">
              <input type="checkbox" required />
              I accept the library borrowing policy.
            </label>
            <Button className="h-11 w-full rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0]">
              Confirm & Borrow
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
