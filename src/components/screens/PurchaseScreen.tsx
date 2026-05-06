import { useState } from 'react'
import type { Coupon } from '../../types'

interface Props {
  coupon: Coupon
  onBack: () => void
  onHome: () => void
}

export default function PurchaseScreen({ coupon, onBack, onHome }: Props) {
  const [purchased, setPurchased] = useState(false)
  const [showToast, setShowToast] = useState(false)

  function handlePurchase() {
    setPurchased(true)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const discountPercent = Math.round(
    ((coupon.originalPrice - coupon.discountedPrice) / coupon.originalPrice) * 100
  )

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF8F0]">
      {/* Purchase Complete Toast */}
      {showToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#4CAF50] text-white text-sm font-semibold px-5 py-3 rounded-full shadow-xl flex items-center gap-2 animate-slide-up">
          <span>✓</span>
          <span>구매가 완료되었어요!</span>
        </div>
      )}

      {/* Header */}
      <header className="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100 sticky top-0 z-10">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center active:bg-gray-200 transition-colors"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="font-bold text-[#3D2B1F] text-base">쿠폰 구매</span>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
        {/* Product Image Area */}
        <div
          className="mx-4 mt-5 rounded-3xl overflow-hidden flex flex-col items-center justify-center py-12 relative"
          style={{ backgroundColor: coupon.color + '22' }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-4 text-6xl rotate-12 opacity-50">{coupon.emoji}</div>
            <div className="absolute bottom-4 left-4 text-4xl -rotate-12 opacity-50">{coupon.emoji}</div>
          </div>
          <div className="text-7xl mb-3 animate-float relative z-10">{coupon.emoji}</div>
          <div
            className="relative z-10 flex items-center bg-white rounded-full px-3 py-1 shadow-sm"
          >
            <span className="text-xs font-bold" style={{ color: coupon.color }}>{coupon.brand}</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="mx-4 mt-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          {/* Game reward badge */}
          <div className="flex items-center gap-1.5 mb-3">
            <span className="bg-[#FF6B35] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              🎮 게임 보상
            </span>
            <span className="bg-[#FFF8F0] text-[#6B3F2A] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#F5E6D3]">
              {discountPercent}% 할인
            </span>
          </div>

          <h2 className="font-bold text-[#3D2B1F] text-xl mb-4">{coupon.name}</h2>

          {/* Price */}
          <div className="flex items-end gap-3 mb-4 pb-4 border-b border-gray-100">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">할인가</p>
              <p className="text-3xl font-black text-[#FF6B35]">
                {coupon.discountedPrice.toLocaleString()}
                <span className="text-base font-bold ml-1">원</span>
              </p>
            </div>
            <div className="mb-1">
              <p className="text-gray-300 line-through text-base">
                {coupon.originalPrice.toLocaleString()}원
              </p>
              <p className="text-[#FF6B35] text-xs font-bold">
                {coupon.discount.toLocaleString()}원 절약!
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <DetailRow icon="📍" label="사용 가능 매장" value={coupon.available} />
            <DetailRow icon="📅" label="유효기간" value={`구매 후 ${coupon.validDays}일` } />
            <DetailRow icon="🎟️" label="쿠폰 종류" value="모바일 e쿠폰" />
            <DetailRow icon="✅" label="사용 방법" value="매장 방문 후 앱 화면 제시" />
          </div>
        </div>

        {/* Notice */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-gray-100">
          <p className="text-xs font-bold text-[#3D2B1F] mb-2">안내사항</p>
          <ul className="space-y-1">
            {[
              '본 쿠폰은 매장에서 현금처럼 사용 가능한 모바일 e쿠폰입니다.',
              '다른 할인 혜택과 중복 적용이 되지 않을 수 있습니다.',
              '유효기간 내 미사용 시 환불이 불가합니다.',
              '매장 사정에 따라 일부 메뉴는 제외될 수 있습니다.',
            ].map((notice, i) => (
              <li key={i} className="text-xs text-gray-400 flex gap-1.5">
                <span className="text-gray-300 flex-shrink-0">•</span>
                <span>{notice}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Purchase Button */}
      <div className="px-4 py-4 bg-white border-t border-gray-100">
        {purchased ? (
          <div className="space-y-3">
            <div className="bg-[#E8F5E9] rounded-2xl p-4 text-center flex items-center justify-center gap-2">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-bold text-[#2E7D32] text-sm">구매 완료!</p>
                <p className="text-[#4CAF50] text-xs">쿠폰이 내 지갑에 저장되었어요</p>
              </div>
            </div>
            <button
              onClick={onHome}
              className="w-full bg-gradient-to-r from-[#6B3F2A] to-[#C4813A] text-white font-bold py-3.5 rounded-2xl text-base active:scale-[0.98] transition-transform"
            >
              홈으로 돌아가기
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-gray-500 text-sm">결제 금액</span>
              <span className="font-black text-[#3D2B1F] text-lg">
                {coupon.discountedPrice.toLocaleString()}원
              </span>
            </div>
            <button
              onClick={handlePurchase}
              className="w-full bg-gradient-to-r from-[#FF6B35] to-[#FF9A6C] text-white font-bold py-4 rounded-2xl text-base active:scale-[0.98] transition-transform shadow-lg"
            >
              구매하기
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-base w-6 text-center flex-shrink-0">{icon}</span>
      <span className="text-sm text-gray-400 w-24 flex-shrink-0">{label}</span>
      <span className="text-sm font-medium text-[#3D2B1F] flex-1">{value}</span>
    </div>
  )
}
