// ============================================================
// Product Repository — dùng mock data vì chưa có DB migration
// Trong production thật sẽ thay bằng Prisma queries
// ============================================================

export interface CategoryData {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
}

export interface ProductData {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  coverUrl: string;
  categoryId: string;
  categoryName: string;
  soldCount: number;
  viewCount: number;
  isActive: boolean;
  createdAt: string;
  author: string;
  rating: number;
}

// ——— Mock categories
const MOCK_CATEGORIES: CategoryData[] = [
  {
    id: "cat-1",
    name: "Công nghệ thông tin",
    slug: "cong-nghe-thong-tin",
    description: "Tài liệu lập trình, thuật toán, CNTT",
    iconUrl: "💻",
  },
  {
    id: "cat-2",
    name: "Kinh tế - Quản trị",
    slug: "kinh-te-quan-tri",
    description: "Tài liệu kinh tế, quản trị kinh doanh",
    iconUrl: "📊",
  },
  {
    id: "cat-3",
    name: "Toán - Khoa học",
    slug: "toan-khoa-hoc",
    description: "Tài liệu toán học, vật lý, hóa học",
    iconUrl: "🔬",
  },
  {
    id: "cat-4",
    name: "Ngoại ngữ",
    slug: "ngoai-ngu",
    description: "Tài liệu học tiếng Anh, Nhật, Hàn...",
    iconUrl: "🌍",
  },
  {
    id: "cat-5",
    name: "Y - Dược",
    slug: "y-duoc",
    description: "Tài liệu y khoa, dược học",
    iconUrl: "🏥",
  },
];

// ——— Mock products (40 items)
const generateProducts = (): ProductData[] => {
  const categories = MOCK_CATEGORIES;
  const products: ProductData[] = [];
  const titles = [
    "Giáo trình Lập trình Python từ cơ bản đến nâng cao",
    "Thuật toán & Cấu trúc dữ liệu - Tài liệu toàn diện",
    "ReactJS - Xây dựng ứng dụng web hiện đại",
    "Node.js & Express - Backend Development",
    "Machine Learning cơ bản với TensorFlow",
    "Database Design & SQL nâng cao",
    "DevOps & CI/CD Pipeline thực chiến",
    "TypeScript từ A đến Z",
    "Kinh tế vĩ mô - Giáo trình đại học",
    "Quản trị doanh nghiệp & Chiến lược",
    "Marketing Digital 2024",
    "Kế toán tài chính cơ bản",
    "Phân tích dữ liệu với Excel",
    "Quản lý dự án theo chuẩn PMP",
    "Khởi nghiệp - Từ ý tưởng đến thực tế",
    "Đầu tư chứng khoán cho người mới",
    "Giải tích I - Tài liệu toán đại học",
    "Đại số tuyến tính và ứng dụng",
    "Xác suất thống kê toàn diện",
    "Vật lý đại cương - Tập 1",
    "Hóa hữu cơ nâng cao",
    "Phương trình vi phân",
    "Cơ học lý thuyết",
    "Quang học và điện từ học",
    "IELTS 7.0+ - Bộ tài liệu luyện thi",
    "TOEIC 900 - Luyện thi toàn diện",
    "Tiếng Nhật N3 - Giáo trình Minna",
    "Tiếng Hàn TOPIK II",
    "Tiếng Anh chuyên ngành IT",
    "Business English - Giao tiếp công sở",
    "Tiếng Trung HSK 5",
    "Phát âm tiếng Anh chuẩn British",
    "Giải phẫu học người - Atlas",
    "Dược lý học lâm sàng",
    "Bệnh học nội khoa",
    "Sinh lý học cơ thể người",
    "Y học cổ truyền - Châm cứu",
    "Điều dưỡng cơ bản",
    "Vi sinh y học",
    "Hóa sinh lâm sàng",
  ];

  const authors = [
    "TS. Nguyễn Văn An",
    "PGS. Trần Thị Bình",
    "ThS. Lê Minh Cường",
    "GS. Phạm Quốc Dũng",
    "TS. Hoàng Thị Em",
  ];

  const covers = [
    "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&h=400&fit=crop",
    "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop",
  ];

  const catMap: Record<number, CategoryData> = {
    0: categories[0], // CNTT: 0-7
    1: categories[1], // Kinh tế: 8-15
    2: categories[2], // Toán: 16-23
    3: categories[3], // Ngoại ngữ: 24-31
    4: categories[4], // Y-Dược: 32-39
  };

  for (let i = 0; i < 40; i++) {
    const catIndex = Math.floor(i / 8);
    const cat = catMap[catIndex] || categories[0];
    products.push({
      id: `prod-${i + 1}`,
      name: titles[i] || `Tài liệu số ${i + 1}`,
      slug: `tai-lieu-${i + 1}`,
      description: `Tài liệu học tập chất lượng cao dành cho sinh viên và người đi làm. Nội dung được biên soạn kỹ lưỡng bởi các chuyên gia hàng đầu.`,
      price: Math.floor(Math.random() * 150000) + 29000,
      coverUrl: covers[i % covers.length],
      categoryId: cat.id,
      categoryName: cat.name,
      soldCount: Math.floor(Math.random() * 5000) + 100,
      viewCount: Math.floor(Math.random() * 20000) + 500,
      isActive: true,
      createdAt: new Date(
        Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000
      ).toISOString(),
      author: authors[i % authors.length],
      rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
    });
  }

  return products;
};

const MOCK_PRODUCTS = generateProducts();

// ——— Repository functions

export const getAllCategoriesRepo = async (): Promise<CategoryData[]> => {
  return MOCK_CATEGORIES;
};

export const getProductsByCategoryRepo = async (
  categoryId: string,
  page: number,
  limit: number
): Promise<{ products: ProductData[]; total: number }> => {
  const filtered = MOCK_PRODUCTS.filter((p) => p.categoryId === categoryId && p.isActive);
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);
  return { products: paged, total: filtered.length };
};

export const getBestSellersRepo = async (
  page: number,
  limit: number
): Promise<{ products: ProductData[]; total: number }> => {
  const sorted = [...MOCK_PRODUCTS]
    .filter((p) => p.isActive)
    .sort((a, b) => b.soldCount - a.soldCount);
  const top = sorted.slice(0, 10); // Chỉ lấy top 10
  const start = (page - 1) * limit;
  const paged = top.slice(start, start + limit);
  return { products: paged, total: top.length };
};

export const getMostViewedRepo = async (
  page: number,
  limit: number
): Promise<{ products: ProductData[]; total: number }> => {
  const sorted = [...MOCK_PRODUCTS]
    .filter((p) => p.isActive)
    .sort((a, b) => b.viewCount - a.viewCount);
  const top = sorted.slice(0, 10); // Chỉ lấy top 10
  const start = (page - 1) * limit;
  const paged = top.slice(start, start + limit);
  return { products: paged, total: top.length };
};
