import { useState, useEffect, useRef, useCallback } from 'react'
import type { Recipe, Ingredient, JudgmentType, GameResult } from '../../types'
import { ingredientInfo, allIngredientButtons } from '../../data/recipes'
import { calcGrade, calcReward, calcCurrency } from '../../data/rewards'

interface Props {
  recipe: Recipe
  onComplete: (result: GameResult) => void
}

interface FeedbackBubble {
  id: number
  judgment: JudgmentType
  ingredient: string
  x: number
}

const JUDGMENT_SCORE: Record<JudgmentType, number> = {
  PERFECT: 300,
  GOOD: 150,
  MISS: 0,
}

const JUDGMENT_COLOR: Record<JudgmentType, string> = {
  PERFECT: '#4CAF50',
  GOOD: '#FF9800',
  MISS: '#F44336',
}

export default function GamePlayScreen({ recipe, onComplete }: Props) {
  const [timeLeft, setTimeLeft] = useState(recipe.timeLimit)
  const [score, setScore] = useState(0)
  const [addedIngredients, setAddedIngredients] = useState<Ingredient[]>([])
  const [feedbacks, setFeedbacks] = useState<FeedbackBubble[]>([])
  const [perfectStreak, setPerfectStreak] = useState(0)
  const [perfectCount, setPerfectCount] = useState(0)
  const [goodCount, setGoodCount] = useState(0)
  const [missCount, setMissCount] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [comboMsg, setComboMsg] = useState<string | null>(null)
  const [gaugeRunning, setGaugeRunning] = useState(false)
  const [gaugePos, setGaugePos] = useState(0)
  const [pendingShot, setPendingShot] = useState(false)
  const gaugeRef = useRef<number | null>(null)
  const feedbackIdRef = useRef(0)
  const timerRef = useRef<number | null>(null)
  const comboTimerRef = useRef<number | null>(null)

  // Countdown timer
  useEffect(() => {
    if (isComplete) return
    timerRef.current = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!)
          finishGame(score, addedIngredients, perfectCount, goodCount, missCount, 0)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current!)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete])

  // Gauge animation
  useEffect(() => {
    if (!gaugeRunning) return
    const speed = 2.5
    let dir = 1
    let pos = 0
    gaugeRef.current = window.setInterval(() => {
      pos += speed * dir
      if (pos >= 100) { pos = 100; dir = -1 }
      if (pos <= 0) { pos = 0; dir = 1 }
      setGaugePos(pos)
    }, 16)
    return () => clearInterval(gaugeRef.current!)
  }, [gaugeRunning])

  const addFeedback = useCallback((judgment: JudgmentType, ingredient: string) => {
    const id = ++feedbackIdRef.current
    const x = 10 + Math.random() * 60
    setFeedbacks(prev => [...prev, { id, judgment, ingredient, x }])
    setTimeout(() => {
      setFeedbacks(prev => prev.filter(f => f.id !== id))
    }, 1200)
  }, [])

  const showCombo = useCallback((streak: number) => {
    if (streak < 2) return
    const msg = streak >= 3 ? `🔥 COMBO x${streak}!` : `⚡ COMBO x${streak}!`
    setComboMsg(msg)
    clearTimeout(comboTimerRef.current!)
    comboTimerRef.current = window.setTimeout(() => setComboMsg(null), 1000)
  }, [])

  const finishGame = useCallback((
    finalScore: number,
    _added: Ingredient[],
    pCount: number,
    gCount: number,
    mCount: number,
    remaining: number,
  ) => {
    if (isComplete) return
    setIsComplete(true)
    clearInterval(timerRef.current!)

    const timeBonus = remaining * 30
    const totalScore = Math.min(finalScore + timeBonus, 9999)
    const grade = calcGrade(totalScore)
    const coupon = calcReward(grade, recipe)
    const currency = calcCurrency(grade, totalScore)

    const result: GameResult = {
      score: totalScore,
      grade,
      perfectCount: pCount,
      goodCount: gCount,
      missCount: mCount,
      recipe,
      coupon,
      currency,
      timeBonus,
    }
    setTimeout(() => onComplete(result), 600)
  }, [isComplete, recipe, onComplete])

  const handleIngredientClick = useCallback((ing: string) => {
    if (isComplete) return

    const isRequired = recipe.ingredients.includes(ing as Ingredient)
    const alreadyAdded = addedIngredients.includes(ing as Ingredient)

    // Shot requires gauge mechanic
    if (ing === 'shot' && isRequired && !alreadyAdded) {
      if (!gaugeRunning) {
        setGaugeRunning(true)
        setPendingShot(true)
        return
      }
    }

    let judgment: JudgmentType
    let points = 0

    if (!isRequired || alreadyAdded) {
      judgment = 'MISS'
    } else {
      const r = Math.random()
      judgment = r < 0.45 ? 'PERFECT' : r < 0.85 ? 'GOOD' : 'MISS'
    }

    points = JUDGMENT_SCORE[judgment]
    addFeedback(judgment, ing)

    let newStreak = perfectStreak
    let newPerfect = perfectCount
    let newGood = goodCount
    let newMiss = missCount

    if (judgment === 'PERFECT') {
      newStreak = perfectStreak + 1
      newPerfect = perfectCount + 1
      if (newStreak === 2) points += 200
      if (newStreak >= 3) points += 500
      showCombo(newStreak)
      setPerfectStreak(newStreak)
      setPerfectCount(newPerfect)
    } else if (judgment === 'GOOD') {
      newStreak = 0
      newGood = goodCount + 1
      setPerfectStreak(0)
      setGoodCount(newGood)
    } else {
      newStreak = 0
      newMiss = missCount + 1
      setPerfectStreak(0)
      setMissCount(newMiss)
    }

    const newScore = score + points
    setScore(newScore)

    if (isRequired && !alreadyAdded) {
      const newAdded = [...addedIngredients, ing as Ingredient]
      setAddedIngredients(newAdded)

      if (newAdded.length === recipe.ingredients.length) {
        finishGame(newScore, newAdded, newPerfect, newGood, newMiss, timeLeft)
      }
    }
  }, [
    isComplete, recipe, addedIngredients, gaugeRunning, perfectStreak,
    perfectCount, goodCount, missCount, score, timeLeft, addFeedback, showCombo, finishGame,
  ])

  const handleShotStop = useCallback(() => {
    if (!gaugeRunning || !pendingShot) return
    clearInterval(gaugeRef.current!)
    setGaugeRunning(false)
    setPendingShot(false)

    const center = 50
    const diff = Math.abs(gaugePos - center)
    let judgment: JudgmentType
    if (diff <= 10) judgment = 'PERFECT'
    else if (diff <= 25) judgment = 'GOOD'
    else judgment = 'MISS'

    let points = JUDGMENT_SCORE[judgment]
    addFeedback(judgment, 'shot')

    let newStreak = perfectStreak
    let newPerfect = perfectCount
    let newGood = goodCount
    let newMiss = missCount

    if (judgment === 'PERFECT') {
      newStreak = perfectStreak + 1
      newPerfect = perfectCount + 1
      if (newStreak === 2) points += 200
      if (newStreak >= 3) points += 500
      showCombo(newStreak)
      setPerfectStreak(newStreak)
      setPerfectCount(newPerfect)
    } else if (judgment === 'GOOD') {
      newStreak = 0
      newGood = goodCount + 1
      setPerfectStreak(0)
      setGoodCount(newGood)
    } else {
      newStreak = 0
      newMiss = missCount + 1
      setPerfectStreak(0)
      setMissCount(newMiss)
    }

    const newScore = score + points
    setScore(newScore)

    const newAdded = [...addedIngredients, 'shot' as Ingredient]
    setAddedIngredients(newAdded)

    if (newAdded.length === recipe.ingredients.length) {
      finishGame(newScore, newAdded, newPerfect, newGood, newMiss, timeLeft)
    }
  }, [
    gaugeRunning, pendingShot, gaugePos, perfectStreak, perfectCount,
    goodCount, missCount, score, addedIngredients, recipe, timeLeft,
    addFeedback, showCombo, finishGame,
  ])

  const timerPercent = (timeLeft / recipe.timeLimit) * 100
  const timerColor = timeLeft > 8 ? '#4CAF50' : timeLeft > 4 ? '#FF9800' : '#F44336'
  const allDone = addedIngredients.length === recipe.ingredients.length

  return (
    <div className="flex flex-col h-screen bg-[#FFF8F0] overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white px-5 py-3 flex items-center gap-3 border-b border-gray-100">
        {/* Timer */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <span className={`text-sm font-bold ${timeLeft <= 4 ? 'text-red-500 animate-pulse' : 'text-[#3D2B1F]'}`}>
                ⏱ {timeLeft}초
              </span>
            </div>
            <span className="text-sm font-bold text-[#6B3F2A]">
              SCORE <span className="text-[#FF6B35]">{score.toLocaleString()}</span>
            </span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{ width: `${timerPercent}%`, backgroundColor: timerColor }}
            />
          </div>
        </div>
      </div>

      {/* Order Card */}
      <div className="mx-4 mt-3">
        <div
          className="rounded-2xl p-4 flex items-center gap-3"
          style={{ backgroundColor: recipe.bgColor }}
        >
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0 bg-white/60"
          >
            {recipe.emoji}
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-0.5">주문 메뉴</p>
            <p className="font-bold text-[#3D2B1F] text-base">{recipe.name}</p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              {recipe.ingredients.map(ing => {
                const done = addedIngredients.includes(ing)
                const info = ingredientInfo[ing]
                return (
                  <span
                    key={ing}
                    className={`text-xs px-2 py-0.5 rounded-full font-medium transition-all ${
                      done
                        ? 'bg-[#4CAF50] text-white line-through'
                        : 'bg-white/80 text-gray-600'
                    }`}
                  >
                    {info?.emoji} {info?.label}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Brewing Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center mx-4 my-3">
        {/* Combo message */}
        {comboMsg && (
          <div className="absolute top-0 inset-x-0 flex justify-center z-20 pointer-events-none">
            <span className="bg-[#FF6B35] text-white font-bold text-sm px-4 py-1.5 rounded-full animate-bounce-in shadow-lg">
              {comboMsg}
            </span>
          </div>
        )}

        {/* Feedback bubbles */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {feedbacks.map(fb => (
            <div
              key={fb.id}
              className="absolute animate-bounce-in"
              style={{ left: `${fb.x}%`, top: '30%' }}
            >
              <span
                className="font-black text-base drop-shadow-md"
                style={{ color: JUDGMENT_COLOR[fb.judgment] }}
              >
                {fb.judgment}
              </span>
            </div>
          ))}
        </div>

        {/* Cup Visual */}
        <div className="relative">
          <CupVisual recipe={recipe} added={addedIngredients} />
        </div>

        {/* Shot Gauge (shown when shot is being made) */}
        {gaugeRunning && (
          <div className="mt-4 w-full max-w-[240px]">
            <p className="text-center text-sm font-bold text-[#3D2B1F] mb-2">
              ☕ 샷 추출 타이밍!
            </p>
            <div className="relative h-10 bg-gray-100 rounded-full overflow-hidden border-2 border-[#C4813A]">
              {/* Perfect zone */}
              <div className="absolute inset-y-0 bg-green-200/60 rounded-sm" style={{ left: '40%', width: '20%' }} />
              {/* Good zone */}
              <div className="absolute inset-y-0 bg-yellow-200/60 rounded-sm" style={{ left: '25%', width: '15%' }} />
              <div className="absolute inset-y-0 bg-yellow-200/60 rounded-sm" style={{ left: '60%', width: '15%' }} />
              {/* Indicator */}
              <div
                className="absolute top-1 bottom-1 w-3 bg-[#FF6B35] rounded-full shadow-md transition-none"
                style={{ left: `calc(${gaugePos}% - 6px)` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-[#3D2B1F]/50">PERFECT</span>
              </div>
            </div>
            <button
              onClick={handleShotStop}
              className="mt-2 w-full bg-[#FF6B35] text-white font-bold py-2 rounded-xl text-sm active:scale-95 transition-transform"
            >
              STOP! ☕
            </button>
          </div>
        )}
      </div>

      {/* Ingredient Buttons */}
      <div className="bg-white border-t border-gray-100 px-4 pt-3 pb-4">
        {allDone || isComplete ? (
          <div className="text-center py-2">
            <div className="text-2xl mb-1 animate-bounce">🎉</div>
            <p className="text-sm font-bold text-[#4CAF50]">완성! 결과를 확인해보세요...</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 text-center mb-2">재료를 탭해서 추가하세요</p>
            <div className="grid grid-cols-4 gap-2">
              {allIngredientButtons.map(ing => {
                const info = ingredientInfo[ing]
                const isRequired = recipe.ingredients.includes(ing as Ingredient)
                const isDone = addedIngredients.includes(ing as Ingredient)
                const isActive = gaugeRunning && ing === 'shot'

                return (
                  <button
                    key={ing}
                    onClick={() => isActive ? handleShotStop() : handleIngredientClick(ing)}
                    disabled={isDone}
                    className={`relative flex flex-col items-center justify-center py-2.5 px-1 rounded-2xl text-center transition-all active:scale-90 ${
                      isDone
                        ? 'bg-gray-50 opacity-40'
                        : isRequired
                          ? 'bg-[#FFF8F0] border-2 border-[#C4813A] shadow-sm active:bg-[#F5E6D3]'
                          : 'bg-gray-50 border border-gray-200 active:bg-gray-100'
                    } ${isActive ? 'animate-pulse-fast border-[#FF6B35] bg-orange-50' : ''}`}
                  >
                    {isDone && (
                      <div className="absolute top-0.5 right-0.5 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-[8px]">✓</span>
                      </div>
                    )}
                    <span className="text-xl mb-0.5">{info?.emoji}</span>
                    <span className={`text-[11px] font-semibold ${isRequired ? 'text-[#6B3F2A]' : 'text-gray-400'}`}>
                      {info?.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function CupVisual({ recipe, added }: { recipe: Recipe; added: Ingredient[] }) {
  const layers = added.map(ing => ingredientInfo[ing]).filter(Boolean)

  return (
    <div className="relative flex flex-col items-center">
      {/* Cup */}
      <div className="relative w-24 h-36 flex flex-col justify-end">
        {/* Cup body */}
        <div className="absolute inset-0 rounded-b-3xl rounded-t-lg border-4 border-[#C4813A] bg-white/80 overflow-hidden">
          {/* Liquid layers */}
          <div className="absolute bottom-0 left-0 right-0 flex flex-col-reverse overflow-hidden rounded-b-3xl">
            {layers.map((info, i) => (
              <div
                key={i}
                className="h-6 w-full transition-all duration-500"
                style={{
                  backgroundColor: `${info?.color}AA`,
                  opacity: 0.8,
                }}
              />
            ))}
          </div>
          {/* Ice cubes if ice */}
          {added.includes('ice') && (
            <div className="absolute top-2 left-2 text-lg opacity-70">🧊</div>
          )}
          {/* Whip on top */}
          {added.includes('whip') && (
            <div className="absolute top-0 inset-x-0 flex justify-center text-xl">🍦</div>
          )}
        </div>

        {/* Cup handle */}
        <div className="absolute -right-4 top-8 w-5 h-12 border-4 border-[#C4813A] rounded-r-2xl bg-transparent" />

        {/* Progress indicator */}
        <div className="absolute -top-8 inset-x-0 flex justify-center">
          <span className="text-xs text-gray-400 font-medium">
            {added.length}/{recipe.ingredients.length}
          </span>
        </div>
      </div>

      {/* Straw for ice drinks */}
      {recipe.type === 'ice' && (
        <div className="absolute -right-1 -top-4 w-2 h-32 bg-gradient-to-b from-pink-300 to-pink-400 rounded-full opacity-80" />
      )}
    </div>
  )
}
