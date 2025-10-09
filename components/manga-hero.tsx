"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Star, Flame, Eye } from "lucide-react";

export function MangaHero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/30 rounded-full blur-3xl floating-animation"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl floating-animation"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-300/20 rounded-full blur-3xl floating-animation"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 fade-in-up">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-semibold text-orange-600">
                Nền tảng manga số 1 Việt Nam
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight fade-in-up stagger-1">
              <span className="gradient-text">Khám phá</span>
              <br />
              <span className="text-gray-900">Thế giới manga</span>
              <br />
              <span className="gradient-text">Vô tận</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed fade-in-up stagger-2">
              Đọc hàng ngàn bộ manga chất lượng cao, cập nhật mới nhất mỗi ngày.
              Trải nghiệm đọc truyện mượt mà trên mọi thiết bị.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 fade-in-up stagger-3">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-xl text-lg px-8 shine-effect"
              >
                Bắt đầu đọc ngay
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 text-lg px-8 bg-transparent"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Xem xu hướng
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4 fade-in-up stagger-4">
              <div>
                <div className="text-3xl font-bold gradient-text">5000+</div>
                <div className="text-gray-600">Manga</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold gradient-text">1M+</div>
                <div className="text-gray-600">Độc giả</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold gradient-text">4.9★</div>
                <div className="text-gray-600">Đánh giá</div>
              </div>
            </div>
          </div>

          <div className="relative fade-in-up stagger-2">
            {/* Main featured manga */}
            {/* Main manga container with responsive constraints */}
            <div className="relative group max-w-[280px] sm:max-w-[320px] md:max-w-md mx-auto">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-all duration-500">
                <img
                  src="/one-piece-luffy-manga-cover.jpg"
                  alt="One Piece Featured"
                  className="w-full h-auto aspect-[3/4] object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 mb-2">
                      <Flame className="w-4 h-4 text-orange-400" />
                      <span className="text-xs font-bold bg-orange-500 px-2 py-0.5 rounded-full">
                        HOT
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black mb-1">
                      One Piece
                    </h3>
                    <p className="text-xs sm:text-sm opacity-90 mb-3">
                      Cuộc phiêu lưu tìm kho báu huyền thoại
                    </p>
                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        <span>2.5M lượt đọc</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span>4.9</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glowing border effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity -z-10"></div>
            </div>

            {/* Smaller manga cards with better responsive positioning */}
            <div className="hidden sm:block absolute right-0 sm:-right-2 md:-right-4 top-8 w-24 sm:w-28 md:w-32 rounded-2xl overflow-hidden shadow-xl transform hover:scale-110 transition-all duration-300 floating-animation z-20">
              <img
                src="/demon-slayer-tanjiro-manga-cover.webp"
                alt="Demon Slayer"
                className="w-full h-auto aspect-[3/4] object-cover"
              />
              <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full">
                NEW
              </div>
            </div>

            <div
              className="hidden sm:block absolute left-0 sm:-left-2 md:-left-4 bottom-24 sm:bottom-32 w-20 sm:w-24 md:w-28 rounded-2xl overflow-hidden shadow-xl transform hover:scale-110 transition-all duration-300 floating-animation z-20"
              style={{ animationDelay: "1.5s" }}
            >
              <img
                src="/jujutsu-kaisen-yuji-manga-cover.jpg"
                alt="Jujutsu Kaisen"
                className="w-full h-auto aspect-[3/4] object-cover"
              />
              <div className="absolute top-2 right-2 bg-purple-500 text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <Flame className="w-2 sm:w-3 h-2 sm:h-3" />
                <span className="hidden sm:inline">HOT</span>
              </div>
            </div>

            <div
              className="hidden sm:block absolute right-0 sm:-right-4 md:-right-8 bottom-4 w-16 sm:w-20 md:w-24 rounded-2xl overflow-hidden shadow-xl transform hover:scale-110 transition-all duration-300 floating-animation z-20"
              style={{ animationDelay: "3s" }}
            >
              <img
                src="/attack-on-titan-eren-manga-cover.webp"
                alt="Attack on Titan"
                className="w-full h-auto aspect-[3/4] object-cover"
              />
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full blur-2xl opacity-60 animate-pulse"></div>
            <div
              className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-2xl opacity-60 animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
