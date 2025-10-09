interface CategoryCardProps {
  category: {
    name: string
    icon: string
    count: number
    color: string
  }
  index: number
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <div className={`fade-in-up stagger-${index + 1}`}>
      <div className="group relative overflow-hidden rounded-2xl p-6 bg-white shadow-lg hover:shadow-2xl transition-all duration-300 manga-card-hover cursor-pointer">
        {/* Gradient background on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
        ></div>

        <div className="relative z-10 text-center">
          <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{category.icon}</div>
          <h3 className="font-bold text-gray-900 mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-pink-500 transition-all">
            {category.name}
          </h3>
          <p className="text-sm text-gray-600">{category.count} truyện</p>
        </div>

        {/* Border gradient on hover */}
        <div
          className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
          style={{
            background: `linear-gradient(white, white) padding-box, linear-gradient(135deg, var(--tw-gradient-stops)) border-box`,
            border: "2px solid transparent",
          }}
        ></div>
      </div>
    </div>
  )
}
