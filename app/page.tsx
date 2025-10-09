import { MangaHero } from "@/components/manga-hero"
import { MangaCard } from "@/components/manga-card"
import { CategoryCard } from "@/components/category-card"
import { Button } from "@/components/ui/button"
import { Search, TrendingUp, BookOpen, Users, Heart } from "lucide-react"

export default function HomePage() {
  const featuredManga = [
    {
      id: 1,
      title: "One Piece",
      author: "Eiichiro Oda",
      image: "/one-piece-luffy-manga-cover.jpg",
      rating: 4.9,
      chapters: 1095,
      genre: "Phiêu lưu",
      trending: true,
    },
    {
      id: 2,
      title: "Naruto",
      author: "Masashi Kishimoto",
      image: "/naruto-uzumaki-manga-cover.jpg",
      rating: 4.8,
      chapters: 700,
      genre: "Hành động",
      trending: true,
    },
    {
      id: 3,
      title: "Attack on Titan",
      author: "Hajime Isayama",
      image: "/attack-on-titan-eren-manga-cover.webp",
      rating: 4.9,
      chapters: 139,
      genre: "Kinh dị",
      trending: false,
    },
    {
      id: 4,
      title: "Demon Slayer",
      author: "Koyoharu Gotouge",
      image: "/demon-slayer-tanjiro-manga-cover.webp",
      rating: 4.7,
      chapters: 205,
      genre: "Hành động",
      trending: true,
    },
    {
      id: 5,
      title: "My Hero Academia",
      author: "Kohei Horikoshi",
      image: "/my-hero-academia-deku-manga-cover.jpg",
      rating: 4.6,
      chapters: 380,
      genre: "Siêu anh hùng",
      trending: false,
    },
    {
      id: 6,
      title: "Jujutsu Kaisen",
      author: "Gege Akutami",
      image: "/jujutsu-kaisen-yuji-manga-cover.jpg",
      rating: 4.8,
      chapters: 245,
      genre: "Hành động",
      trending: true,
    },
  ]

  const categories = [
    { name: "Hành động", icon: "⚔️", count: 1250, color: "from-red-500 to-orange-500" },
    { name: "Lãng mạn", icon: "💕", count: 890, color: "from-pink-500 to-rose-500" },
    { name: "Phiêu lưu", icon: "🗺️", count: 1100, color: "from-blue-500 to-cyan-500" },
    { name: "Kinh dị", icon: "👻", count: 450, color: "from-purple-500 to-indigo-500" },
    { name: "Hài hước", icon: "😄", count: 670, color: "from-yellow-500 to-amber-500" },
    { name: "Siêu nhiên", icon: "✨", count: 820, color: "from-violet-500 to-purple-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-orange-500" />
              <span className="text-2xl font-bold gradient-text">MangaVerse</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                Trang chủ
              </a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                Thể loại
              </a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                Xếp hạng
              </a>
              <a href="#" className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
                Mới nhất
              </a>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-orange-100">
                <Search className="w-5 h-5" />
              </Button>
              <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-lg">
                Đăng nhập
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <MangaHero />

      {/* Stats Section */}
      <section className="py-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center fade-in-up stagger-1">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 text-white mb-3 shadow-lg">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold gradient-text">5,000+</div>
              <div className="text-gray-600 font-medium">Truyện tranh</div>
            </div>
            <div className="text-center fade-in-up stagger-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white mb-3 shadow-lg">
                <Users className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold gradient-text">1M+</div>
              <div className="text-gray-600 font-medium">Độc giả</div>
            </div>
            <div className="text-center fade-in-up stagger-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 text-white mb-3 shadow-lg">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold gradient-text">100+</div>
              <div className="text-gray-600 font-medium">Cập nhật/ngày</div>
            </div>
            <div className="text-center fade-in-up stagger-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white mb-3 shadow-lg">
                <Heart className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold gradient-text">500K+</div>
              <div className="text-gray-600 font-medium">Yêu thích</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">Khám phá thể loại</h2>
            <p className="text-gray-600 text-lg">Tìm kiếm manga yêu thích theo thể loại</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Manga */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold gradient-text mb-2">Manga nổi bật</h2>
              <p className="text-gray-600 text-lg">Những bộ manga được yêu thích nhất</p>
            </div>
            <Button
              variant="outline"
              className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white bg-transparent"
            >
              Xem tất cả
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredManga.map((manga, index) => (
              <MangaCard key={manga.id} manga={manga} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Bắt đầu hành trình manga của bạn</h2>
          <p className="text-xl mb-8 text-white/90">Đọc miễn phí hàng ngàn bộ manga chất lượng cao</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 shadow-xl text-lg px-8">
              Đăng ký ngay
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 bg-transparent"
            >
              Tìm hiểu thêm
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-8 h-8 text-orange-500" />
                <span className="text-2xl font-bold">MangaVerse</span>
              </div>
              <p className="text-gray-400">Nền tảng đọc manga trực tuyến hàng đầu Việt Nam</p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Thể loại</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Hành động
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Lãng mạn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Phiêu lưu
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Kinh dị
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Hỗ trợ</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Trung tâm trợ giúp
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Liên hệ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Điều khoản
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-500 transition-colors">
                    Chính sách
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Theo dõi chúng tôi</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <span className="text-xl">f</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <span className="text-xl">t</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <span className="text-xl">i</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 MangaVerse. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
