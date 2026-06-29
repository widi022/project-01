"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

type ReviewFormProps = {
  onSubmit: (star: number, comment: string) => void;
};

export function ReviewForm({ onSubmit }: ReviewFormProps) {
  const [star, setStar] = useState(5);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    onSubmit(star, String(form.get("comment") || ""));
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border p-4">
      <div className="flex items-center gap-2">
        {Array.from({ length: 5 }, (_, index) => index + 1).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setStar(value)}
            aria-label={`Rating ${value}`}
          >
            <Star
              className={`size-7 ${
                value <= star
                  ? "fill-[#FDB022] text-[#FDB022]"
                  : "fill-slate-200 text-slate-200"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        name="comment"
        required
        rows={4}
        placeholder="Please share your thoughts about this book"
        className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-[#1C65DA]/30"
      />
      <Button className="w-full rounded-full bg-[#1C65DA] text-white hover:bg-[#1556C0]">
        Send
      </Button>
    </form>
  );
}
