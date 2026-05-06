import { useState } from 'react'
import type { GameResult } from '../../types'
import { gradeConfig } from '../../data/rewards'

interface Props {
  result: GameResult
  onPurchase: () => void
  onPlayAgain: () => void
  playsRemaining: number
}

export default function ResultScreen({ result, onPurchase, onPlayAgain, playsRemaining }: Props) {
  const [adWatched, setAdWatched] = useState(false)
  const [shareCount, setShareCount] = useState(0)
  const [extraPlays, setExtraPlays] = useState(0)
  const [showShareToast, setShowShareToast] = useState(false)

  const config = gradeConfig[result.grade]
  const hasCoupon = !!result.coupon
  const canPlay = playsRemaining + extraPlays > 0

  function handleWatchAd() {
    if (adWatched) return
    // Simulate ad view
    setTimeout(() => {
      setAdWatched(true)
      setExtraPlays(p => p + 1)
    }, 1500)
  }

  function handleShare() {
    const newCount = shareCount + 1
    setShareCount(newCount)
    setShowShareToast(true)
    setTimeout(() => setShowShareToast(false), 2000)
    if (newCount >= 3) {
      setExtraPlays(p => p + 1)
    }
  }

  const gradientMap: Record<string, string> = {
    SSS: 'from-orange-400 to-red-500',
    SS: 'from-purple-500 to-pink-500',
    S:  'from-blue-400 to-cyan-400',
    A:  'from-green-400 to-emerald-500',
    B:  'from-gray-400 to-gray-500',
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF8F0] relative overflow-hidden">
      {/* Share toast */}
      {showShareToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#3D2B1F] text-white text-sm font-medium px-4 py-2.5 rounded-full shadow-lg animate-slide-up">
          {shareCount < 3 ? `${shareCount}/3명 공유 완료!` : '🎉 추가 플레이권 획득!'}
        </div>
      )}

      {/* Grade Hero */}
      <div className={`bg-gradient-to-br ${gradientMap[result.grade]} px-5 pt-10 pb-8 text-white text-center relative overflow-hidden`}>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-6 -translate-x-4" />

        <div className="relative z-10">
          <div className="text-4xl mb-2 animate-bounce-in">{config.emoji}</div>
          <div
            className="text-6xl font-black mb-1 animate-bounce-in"
            style={{ textShadow: '0 3px 10px rgba(0,0,0,0.2)' }}
          >
            {result.grade}
          </div>
          <p className="text-white/90 text-sm font-semibold mb-4">{config.message}</p>

          {/* Stats Row */}
          <div className="flex justify-center gap-4">
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center">
              <p className="text-white font-black text-lg">{result.score.toLocaleString()}</p>
              <p className="text-white/70 text-[10px]">SCORE</p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center">
              <p className="text-white font-black text-lg">{result.perfectCount}x</p>
              <p className="text-white/70 text-[10px]">PERFECT</p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center">
              <p className="text-white font-black text-lg">+{result.timeBonus}</p>
              <p className="text-white/70 text-[10px]">TIME BONUS</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-4">
        {/* Completed Drink */}
        <div className="mx-4 -mt-4 bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ backgroundColor: result.recipe.bgColor }}
          >
            {result.recipe.emoji}
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">완성 음료</p>
            <p className="font-bold text-[#3D2B1F] text-base">{result.recipe.name}</p>
            <div className="flex gap-1 mt-1">
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white`} style={{ backgroundColor: config.color }}>
                {result.grade}
              </span>
              <span className="text-[10px] text-gray-400">
                PERFECT {result.perfectCount} · GOOD {result.goodCount} · MISS {result.missCount}
              </span>
            </div>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[#FF6B35] font-black text-lg">+{result.currency}</p>
            <p className="text-[10px] text-gray-400">재화 획득</p>
          </div>
        </div>

        {/* Coupon Reward */}
        {hasCoupon && result.coupon ? (
          <div className="mx-4 mt-3">
            <div className="bg-gradient-to-r from-[#FF6B35] to-[#FF9A6C] rounded-2xl p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🎫</span>
                <p className="font-bold text-sm">쿠폰 획득 완료!</p>
              </div>
              <div className="bg-white/20 rounded-xl p-3 flex items-center gap-3">
                <span className="text-3xl">{result.coupon.emoji}</span>
                <div>
                  <p className="font-bold text-sm">{result.coupon.brand}</p>
                  <p className="text-white/90 text-xs">{result.coupon.name}</p>
                  <p className="text-white font-black text-lg mt-0.5">
                    {result.coupon.discount.toLocaleString()}원 할인
                  </p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-xs text-white/70">유효기간</p>
                  <p className="text-xs font-semibold">{result.coupon.validDays}일</p>
                </div>
              </div>
            </div>

            <button
              onClick={onPurchase}
              className="mt-3 w-full bg-[#3D2B1F] text-white font-bold py-4 rounded-2xl text-base active:scale-[0.98] transition-transform shadow-lg flex items-center justify-center gap-2"
            >
              <span>지금 구매하기</span>
              <span className="bg-white/20 text-sm px-2 py-0.5 rounded-full">
                {result.coupon.discountedPrice.toLocaleString()}원
              </span>
            </button>
          </div>
        ) : (
          <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                {result.grade === 'S' ? '🎲' : result.grade === 'A' ? '💰' : '🎁'}
              </div>
              <div>
                <p className="font-bold text-[#3D2B1F] text-sm">
                  {result.grade === 'S' ? '랜덤 보상 획득!' : result.grade === 'A' ? '기본 재화 획득!' : '참여 보상 획득!'}
                </p>
                <p className="text-gray-400 text-xs mt-0.5">
                  {result.grade === 'B' || result.grade === 'A'
                    ? 'SS 이상 달성 시 할인 쿠폰을 받을 수 있어요!'
                    : 'SSS 달성 시 100% 쿠폰 지급!'}
                </p>
              </div>
            </div>
            {result.recipe && (
              <button
                onClick={onPurchase}
                className="mt-3 w-full border-2 border-[#C4813A] text-[#6B3F2A] font-bold py-3 rounded-xl text-sm active:scale-[0.98] transition-transform"
              >
                방금 만든 {result.recipe.name} 구경하기 →
              </button>
            )}
          </div>
        )}

        {/* Extra Plays Section */}
        <div className="mx-4 mt-3 bg-white rounded-2xl p-4 border border-gray-100">
          <p className="font-bold text-[#3D2B1F] text-sm mb-3">
            🎮 추가 플레이 받기
            {extraPlays > 0 && (
              <span className="ml-2 bg-[#FF6B35] text-white text-xs px-2 py-0.5 rounded-full">
                +{extraPlays}회 획득!
              </span>
            )}
          </p>

          {/* Watch Ad */}
          <button
            onClick={handleWatchAd}
            disabled={adWatched}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all active:scale-[0.98] mb-2 ${
              adWatched
                ? 'bg-gray-50 border-gray-100 opacity-60'
                : 'bg-[#FFF8F0] border-[#F5E6D3] active:bg-[#F5E6D3]'
            }`}
          >
            <div className="w-10 h-10 bg-[#FF6B35] rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              📺
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-[#3D2B1F] text-sm">
                {adWatched ? '광고 시청 완료 ✓' : '광고 보고 플레이 받기'}
              </p>
              <p className="text-gray-400 text-xs">추가 플레이 1회 즉시 지급</p>
            </div>
            <span className="text-[#FF6B35] font-bold text-sm">+1회</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            disabled={shareCount >= 3}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all active:scale-[0.98] ${
              shareCount >= 3
                ? 'bg-gray-50 border-gray-100 opacity-60'
                : 'bg-[#FFF8F0] border-[#F5E6D3] active:bg-[#F5E6D3]'
            }`}
          >
            <div className="w-10 h-10 bg-[#9C27B0] rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              🔗
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-[#3D2B1F] text-sm">
                {shareCount >= 3 ? '공유 완료 ✓' : '친구 공유하기'}
              </p>
              <p className="text-gray-400 text-xs">
                {shareCount < 3 ? `${shareCount}/3명 공유 시 추가 플레이` : '보상 지급 완료!'}
              </p>
            </div>
            <span className="text-[#9C27B0] font-bold text-sm">
              {shareCount < 3 ? `${shareCount}/3` : '✓'}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom: Play Again */}
      <div className="px-4 py-3 border-t border-gray-100 bg-white">
        <button
          onClick={canPlay ? onPlayAgain : undefined}
          className={`w-full font-bold py-3.5 rounded-2xl text-base transition-all ${
            canPlay
              ? 'bg-gradient-to-r from-[#6B3F2A] to-[#C4813A] text-white active:scale-[0.98] shadow-lg'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {canPlay
            ? `🎮 다시 도전하기 (${playsRemaining + extraPlays}회 남음)`
            : '오늘의 플레이 완료! 내일 다시 도전 🌙'}
        </button>
      </div>
    </div>
  )
}
