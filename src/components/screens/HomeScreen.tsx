import { products, brandPromos } from '../../data/products'
import type { Product, BrandPromo } from '../../types'

interface Props {
  onStartGame: () => void
}

export default function HomeScreen({ onStartGame }: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <span className="text-2xl">☕</span>
          <span className="font-bold text-lg text-[#3D2B1F] tracking-tight">CouponCafe</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-gray-500 hover:text-gray-700 transition-colors">
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <button className="w-8 h-8 rounded-full bg-[#F5E6D3] flex items-center justify-center text-sm font-bold text-[#6B3F2A]">
            나
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
        {/* Main Event Banner */}
        <div className="mx-4 mt-4 rounded-2xl overflow-hidden bg-gradient-to-br from-[#6B3F2A] to-[#C4813A] p-5 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
          <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full translate-y-6 -translate-x-4" />
          <div className="relative z-10">
            <div className="inline-flex items-center bg-white/20 rounded-full px-3 py-1 mb-3">
              <span className="text-white text-xs font-semibold">🎮 TODAY EVENT</span>
            </div>
            <h2 className="text-white font-bold text-xl leading-tight mb-1">
              오늘의 바리스타 도전
            </h2>
            <p className="text-white/80 text-sm mb-4">
              게임하고 할인 쿠폰 받기 ☕
            </p>
            <button
              onClick={onStartGame}
              className="bg-white text-[#6B3F2A] font-bold text-sm px-5 py-2.5 rounded-full shadow-md active:scale-95 transition-transform"
            >
              게임 시작하기 →
            </button>
          </div>
          <div className="absolute right-5 bottom-4 text-5xl animate-float select-none">
            ☕
          </div>
        </div>

        {/* Brand Promotions */}
        <div className="px-4 mt-6">
          <h3 className="text-[#3D2B1F] font-bold text-base mb-3">🔥 브랜드 프로모션</h3>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {brandPromos.map((promo: BrandPromo) => (
              <div
                key={promo.id}
                className="flex-shrink-0 rounded-2xl p-4 min-w-[160px]"
                style={{ backgroundColor: promo.color }}
              >
                <div className="text-3xl mb-2">{promo.emoji}</div>
                <p className="font-bold text-sm" style={{ color: promo.textColor }}>
                  {promo.brand}
                </p>
                <p className="text-xs mt-0.5 leading-tight" style={{ color: `${promo.textColor}CC` }}>
                  {promo.tagline}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Game Promo Card */}
        <div className="mx-4 mt-5 rounded-2xl bg-[#FFF8F0] border border-[#F5E6D3] p-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FF6B35] flex items-center justify-center text-2xl flex-shrink-0">
              🏆
            </div>
            <div className="flex-1">
              <p className="font-bold text-[#3D2B1F] text-sm">SSS 달성 시 1,000원 할인 쿠폰!</p>
              <p className="text-gray-500 text-xs mt-0.5">레시피를 완벽히 완성하면 실제 쿠폰 지급</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="bg-[#FF6B35] text-white text-xs px-2 py-0.5 rounded-full font-semibold">SSS</span>
                <span className="bg-[#9C27B0] text-white text-xs px-2 py-0.5 rounded-full font-semibold">SS</span>
                <span className="text-gray-400 text-xs">등급 달성 시 쿠폰 지급</span>
              </div>
            </div>
          </div>
        </div>

        {/* e-Coupon Products */}
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#3D2B1F] font-bold text-base">☕ e쿠폰 상품</h3>
            <button className="text-gray-400 text-xs">전체보기 →</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {products.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-4 py-3 border-t border-gray-100 bg-white">
        <button
          onClick={onStartGame}
          className="w-full bg-gradient-to-r from-[#6B3F2A] to-[#C4813A] text-white font-bold py-3.5 rounded-2xl text-base active:scale-[0.98] transition-transform shadow-lg"
        >
          🎮 바리스타 게임 시작하기
        </button>
      </div>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm active:scale-95 transition-transform cursor-pointer">
      <div className="relative">
        {product.tag && (
          <span
            className="absolute top-0 right-0 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full"
            style={{ backgroundColor: product.tagColor }}
          >
            {product.tag}
          </span>
        )}
        <div className="w-full h-16 bg-[#FFF8F0] rounded-xl flex items-center justify-center text-3xl mb-2">
          {product.emoji}
        </div>
      </div>
      <p className="text-[10px] text-gray-400 font-medium">{product.brand}</p>
      <p className="text-xs font-bold text-[#3D2B1F] leading-tight mt-0.5 line-clamp-2">{product.name}</p>
      <div className="flex items-center gap-1.5 mt-1.5">
        <span className="text-sm font-bold text-[#6B3F2A]">{product.price.toLocaleString()}원</span>
        <span className="text-[10px] line-through text-gray-300">{product.originalPrice.toLocaleString()}</span>
        <span className="text-[10px] font-bold text-[#FF6B35]">{product.discount}%</span>
      </div>
    </div>
  )
}
