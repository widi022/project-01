import type { Book, Category } from "@/lib/api";
import { ErrorState } from "@/components/common/ErrorState";
import { Loading } from "@/components/common/Loading";
import { BookGrid } from "./BookGrid";

const categorySlots = [
  {
    label: "Fiction",
    icon: "/assets/icons/IconCategory.png",
    aliases: ["fiction"],
  },
  {
    label: "Non-Fiction",
    icon: "/assets/icons/IconCategory-1.png",
    aliases: ["non-fiction", "non fiction", "nonfiction"],
  },
  {
    label: "Self-Improvement",
    icon: "/assets/icons/Self-Improvement.png",
    aliases: ["self-improvement", "self improvement", "self-improve"],
  },
  {
    label: "Finance",
    icon: "/assets/icons/IconCategory2.png",
    aliases: ["finance", "business", "economics"],
  },
  {
    label: "Science",
    icon: "/assets/icons/IconCategory3.png",
    aliases: ["science", "technology"],
  },
  {
    label: "Education",
    icon: "/assets/icons/IconCategory4.png",
    aliases: ["education"],
  },
];

function normalizeCategory(value: string) {
  return value.toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ").trim();
}

type BookListPageProps = {
  books: Book[];
  categories: Category[];
  isLoading: boolean;
  isError: boolean;
  search: string;
  categoryId: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onBorrow: (book: Book) => void;
  onCart: (book: Book) => void;
  onDetail: (bookId: number) => void;
};

export function BookListPage({
  books,
  categories,
  isLoading,
  isError,
  categoryId,
  onCategoryChange,
  onBorrow,
  onCart,
  onDetail,
}: BookListPageProps) {
  const displayCategories = categorySlots.map((slot) => {
    const category = categories.find((item) => {
      const name = normalizeCategory(item.name);
      return slot.aliases.some((alias) => name.includes(alias));
    });

    return {
      ...slot,
      id: category?.id,
      active: category ? String(category.id) === categoryId : false,
    };
  });

  return (
    <div className="space-y-9">
      <section className="space-y-6">
        <div className="overflow-hidden rounded-lg">
          <img
            src="/assets/bookyHero.png"
            alt="Welcome to Booky"
            className="h-[168px] w-full object-cover sm:h-[230px] lg:h-[264px]"
          />
        </div>
        <div className="flex justify-center gap-1">
          <span className="size-2 rounded-full bg-[#1C65DA]" />
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="size-2 rounded-full bg-slate-300" />
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {displayCategories.map((category) => (
            <button
              key={category.label}
              type="button"
              onClick={() => category.id && onCategoryChange(String(category.id))}
              className={`rounded-lg bg-white p-3 text-left shadow-sm ring-1 transition hover:-translate-y-0.5 hover:shadow-md ${
                category.active ? "ring-[#1C65DA]" : "ring-black/5"
              }`}
            >
              <span className="flex h-14 items-center justify-center rounded-lg bg-[#D2E3FF]">
                <img
                  src={category.icon}
                  alt=""
                  width={42}
                  height={42}
                />
              </span>
              <span className="mt-3 block text-sm font-medium">{category.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-4">
          <h1 className="text-[26px] font-bold leading-tight">Recommendation</h1>
        </div>
        {isLoading ? (
          <Loading label="Loading books..." />
        ) : isError ? (
          <ErrorState message="Gagal memuat buku" />
        ) : (
          <BookGrid
            books={books}
            onBorrow={onBorrow}
            onCart={onCart}
            onDetail={onDetail}
          />
        )}
      </section>
    </div>
  );
}
