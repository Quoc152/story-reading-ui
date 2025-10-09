import { Star, Eye, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface MangaCardProps {
  manga: {
    id: number
    title: string
    author: string
    image: string
    rating: number
    chapters: number
    genre: string
    trending: boolean
  }
  index: number
}

export function MangaCard({ manga, index }: MangaCardProps) {
  return (
    <div className={`group manga-card-hover fade-in-up stagger-${index + 1}`}>
      <div className="relative rounded-2xl overflow-hidden shadow-lg shine-effect">
        {/* Manga Cover */}
        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={manga.image || "/placeholder.svg"}
            alt={manga.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Trending Badge */}
        {manga.trending && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-lg">
              <TrendingUp className="w-3 h-3 mr-1" />
              Hot
            </Badge>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold">{manga.rating}</span>
              <span className="text-sm text-gray-300">• {manga.chapters} chương</span>
            </div>
            <button className="w-full py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              Đọc ngay
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-orange-500 transition-colors">
          {manga.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-1">{manga.author}</p>
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {manga.genre}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Eye className="w-3 h-3" />
            <span>{(Math.random() * 100).toFixed(1)}K</span>
          </div>
        </div>
      </div>
    </div>
  )
}
