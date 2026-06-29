import type { Category } from "@/lib/api";
import { CategorySelect } from "./CategorySelect";
import { SearchInput } from "./SearchInput";

type BookFilterBarProps = {
  search: string;
  categoryId: string;
  categories: Category[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

export function BookFilterBar({
  search,
  categoryId,
  categories,
  onSearchChange,
  onCategoryChange,
}: BookFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="sm:flex-1">
        <SearchInput value={search} onChange={onSearchChange} />
      </div>
      <CategorySelect
        value={categoryId}
        categories={categories}
        onChange={onCategoryChange}
      />
    </div>
  );
}
