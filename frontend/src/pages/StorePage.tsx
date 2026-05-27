import { useState } from "react";
import { TrendingUp, Eye, BookOpen, Store } from "lucide-react";
import { HorizontalProductSlider } from "../features/products/components/HorizontalProductSlider";
import { CategoryTabs } from "../features/products/components/CategoryTabs";
import { CategoryProductList } from "../features/products/components/CategoryProductList";
import {
  useCategories,
  useBestSellers,
  useMostViewed,
} from "../features/products/hooks/useProducts";

const ITEMS_PER_SLIDE = 5;

const StorePage = () => {
  // ——— Top sliders state
  const [bestSellerPage, setBestSellerPage] = useState(1);
  const [mostViewedPage, setMostViewedPage] = useState(1);

  // ——— Category state
  const [activeCategoryId, setActiveCategoryId] = useState<string>("");

  // ——— Data
  const { data: categoriesData, isLoading: catsLoading } = useCategories();
  const { data: bestSellersData, isLoading: bsLoading } = useBestSellers(
    bestSellerPage,
    ITEMS_PER_SLIDE
  );
  const { data: mostViewedData, isLoading: mvLoading } = useMostViewed(
    mostViewedPage,
    ITEMS_PER_SLIDE
  );

  // Khởi tạo active category khi load xong
  const categories = categoriesData?.data ?? [];
  const resolvedCategoryId =
    activeCategoryId || categories[0]?.id || "";

  const handleCategorySelect = (id: string) => {
    setActiveCategoryId(id);
  };

  const activeCategoryName =
    categories.find((c) => c.id === resolvedCategoryId)?.name ?? "";

  // Tổng số trang của slider (luôn là 2: page 1 và 2 vì tổng 10 sản phẩm / 5 per slide)
  const bsTotalPages = bestSellersData?.pagination.totalPages ?? 2;
  const mvTotalPages = mostViewedData?.pagination.totalPages ?? 2;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* ——— Hero header */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-12 px-4 -mx-4 mb-10 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Store className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Cửa Hàng Tài Liệu</h1>
          </div>
          <p className="text-indigo-100 text-sm max-w-xl">
            Khám phá hàng nghìn tài liệu học tập chất lượng cao từ các chuyên
            gia hàng đầu — nâng tầm kiến thức của bạn ngay hôm nay.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6 mt-6">
            {[
              { label: "Tài liệu", value: "200+" },
              { label: "Danh mục", value: "5" },
              { label: "Tác giả", value: "50+" },
              { label: "Học viên", value: "10k+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-indigo-200 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-14 pb-16">
        {/* ========================================================
            SECTION 1: Top 10 Bán Chạy Nhất
        ======================================================== */}
        <section id="section-best-sellers">
          <HorizontalProductSlider
            title="Top 10 Bán Chạy Nhất"
            subtitle="Những tài liệu được học viên lựa chọn nhiều nhất"
            icon={<TrendingUp className="w-5 h-5 text-rose-500" />}
            badge="best-seller"
            products={bestSellersData?.data ?? []}
            isLoading={bsLoading}
            currentPage={bestSellerPage}
            totalPages={bsTotalPages}
            onPageChange={setBestSellerPage}
            accentColor="rose"
          />
        </section>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200" />

        {/* ========================================================
            SECTION 2: Top 10 Xem Nhiều Nhất
        ======================================================== */}
        <section id="section-most-viewed">
          <HorizontalProductSlider
            title="Top 10 Xem Nhiều Nhất"
            subtitle="Những tài liệu được quan tâm và tìm hiểu nhiều nhất"
            icon={<Eye className="w-5 h-5 text-violet-500" />}
            badge="most-viewed"
            products={mostViewedData?.data ?? []}
            isLoading={mvLoading}
            currentPage={mostViewedPage}
            totalPages={mvTotalPages}
            onPageChange={setMostViewedPage}
            accentColor="violet"
          />
        </section>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200" />

        {/* ========================================================
            SECTION 3: Tất Cả Sản Phẩm Theo Danh Mục (Lazy Loading)
        ======================================================== */}
        <section id="section-by-category">
          {/* Section header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500" />
            <div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <h2 className="text-xl font-bold text-gray-800">
                  Tất Cả Tài Liệu Theo Danh Mục
                </h2>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Cuộn xuống để tải thêm tự động (Lazy Loading)
              </p>
            </div>
          </div>

          {/* Category tabs */}
          <div className="mb-6">
            <CategoryTabs
              categories={categories}
              activeId={resolvedCategoryId}
              onSelect={handleCategorySelect}
              isLoading={catsLoading}
            />
          </div>

          {/* Product list with infinite scroll */}
          {resolvedCategoryId && (
            <CategoryProductList
              key={resolvedCategoryId}
              categoryId={resolvedCategoryId}
              categoryName={activeCategoryName}
            />
          )}
        </section>
      </div>
    </div>
  );
};

export default StorePage;
