import { recipes } from '../../data/recipes'
import type { Recipe } from '../../types'

interface Props {
  playsRemaining: number
  onBack: () => void
  onStart: () => void
}

const stageLabel: Record<number, string> = {
  1: 'EASY',
  2: 'MEDIUM',
  3: 'HARD',
}

const stageColor: Record<number, string> = {
  1: '#4CAF50',
  2: '#FF9800',
  3: '#F44336',
}

export default function GameMainScreen({ playsRemaining, onBack, onStart }: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <header className="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center active:bg-gray-200 transition-colors"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="font-bold text-[#3D2B1F] text-base">TODAY BARISTA</span>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-6">
        {/* Title Section */}
        <div className="px-5 pt-6 pb-4 text-center">
          <div className="text-5xl mb-3 animate-float">☕</div>
          <h2 className="text-2xl font-bold text-[#3D2B1F] mb-1">오늘의 바리스타</h2>
          <p className="text-gray-500 text-sm">레시피를 완성하고 쿠폰을 획득하세요!</p>
        </div>

        {/* Plays Remaining */}
        <div className="mx-5 rounded-2xl bg-white border border-[#F5E6D3] p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">남은 플레이</p>
              <div className="flex items-center gap-1.5">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-base transition-all ${
                      i < playsRemaining
                        ? 'bg-[#FF6B35] text-white shadow-md'
                        : 'bg-gray-100 text-gray-300'
                    }`}
                  >
                    ☕
                  </div>
                ))}
                <span className="ml-1 text-[#3D2B1F] font-bold text-base">{playsRemaining}회</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 mb-0.5">초기화</p>
              <p className="text-sm font-semibold text-[#6B3F2A]">매일 00:00</p>
            </div>
          </div>
        </div>

        {/* Reward Info */}
        <div className="mx-5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-[#FF9A6C] p-4 mb-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">🏆</span>
            <p className="font-bold text-sm">SSS 달성 시 할인 쿠폰 지급!</p>
          </div>
          <p className="text-white/80 text-xs leading-relaxed">
            SS 등급 이상이면 메가커피 할인 쿠폰을 받을 수 있어요. 완벽한 레시피를 완성해보세요!
          </p>
        </div>

        {/* Today's Recipes */}
        <div className="px-5">
          <h3 className="font-bold text-[#3D2B1F] text-sm mb-3">📋 오늘의 레시피 3종</h3>
          <div className="flex flex-col gap-3">
            {recipes.map((recipe: Recipe, index: number) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={index} />
            ))}
          </div>
        </div>

        {/* Brand Banner */}
        <div className="mx-5 mt-5 rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#6B3F2A] to-[#9B6344] p-4 flex items-center justify-between">
            <div>
              <p className="text-white/70 text-xs mb-0.5">제휴 브랜드</p>
              <p className="text-white font-bold text-base">메가커피 × Coffee Tycoon</p>
              <p className="text-white/70 text-xs mt-0.5">공식 레시피로 제조 체험</p>
            </div>
            <div className="text-4xl">☕</div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="px-5 py-4 border-t border-gray-100 bg-white">
        {playsRemaining > 0 ? (
          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-[#6B3F2A] to-[#C4813A] text-white font-bold py-4 rounded-2xl text-base active:scale-[0.98] transition-transform shadow-lg"
          >
            🎮 게임 시작하기
          </button>
        ) : (
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-3">오늘의 플레이를 모두 완료했어요!</p>
            <button className="w-full bg-gray-100 text-gray-500 font-bold py-4 rounded-2xl text-base">
              내일 다시 도전하기 🌙
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function RecipeCard({ recipe, index }: { recipe: Recipe; index: number }) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ backgroundColor: recipe.bgColor }}
      >
        {recipe.emoji}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xs text-gray-400 font-medium">#{index + 1}</span>
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
            style={{ backgroundColor: stageColor[recipe.stage] }}
          >
            {stageLabel[recipe.stage]}
          </span>
        </div>
        <p className="font-bold text-[#3D2B1F] text-sm">{recipe.name}</p>
        <p className="text-gray-400 text-xs mt-0.5">{recipe.description}</p>
      </div>
      <div className="text-right">
        <p className="text-xs text-gray-400">{recipe.timeLimit}초</p>
        <p className="text-[10px] text-gray-300 mt-0.5">{recipe.type === 'ice' ? '🧊 ICE' : '🔥 HOT'}</p>
      </div>
    </div>
  )
}
