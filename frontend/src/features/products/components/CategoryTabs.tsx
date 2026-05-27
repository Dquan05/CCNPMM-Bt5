import type { Category } from "../../../types/product";

interface CategoryTabsProps {
  categories: Category[];
  activeId: string;
  onSelect: (id: string) => void;
  isLoading?: boolean;
}

export const CategoryTabs = ({
  categories,
  activeId,
  onSelect,
  isLoading,
}: CategoryTabsProps) => {
  if (isLoading) {
    return (
      <div className="flex gap-3 flex-wrap">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-10 w-36 rounded-xl bg-gray-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className="flex gap-2 flex-wrap"
      role="tablist"
      aria-label="Danh mục sản phẩm"
    >
      {categories.map((cat) => {
        const isActive = cat.id === activeId;
        return (
          <button
            key={cat.id}
            id={`category-tab-${cat.id}`}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 whitespace-nowrap
              ${
                isActive
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200"
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
          >
            <span className="text-base">{cat.iconUrl}</span>
            {cat.name}
          </button>
        );
      })}
    </div>
  );
};
