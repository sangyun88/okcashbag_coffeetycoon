import { useState } from 'react'
import type { Screen, GameResult, Coupon } from './types'
import { recipes } from './data/recipes'
import { coupons } from './data/coupons'
import HomeScreen from './components/screens/HomeScreen'
import GameMainScreen from './components/screens/GameMainScreen'
import GamePlayScreen from './components/screens/GamePlayScreen'
import ResultScreen from './components/screens/ResultScreen'
import PurchaseScreen from './components/screens/PurchaseScreen'

const TOTAL_RECIPES = recipes.length

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [playsRemaining, setPlaysRemaining] = useState(3)
  const [currentRecipeIndex, setCurrentRecipeIndex] = useState(0)
  const [gameResult, setGameResult] = useState<GameResult | null>(null)
  const [purchaseCoupon, setPurchaseCoupon] = useState<Coupon | null>(null)

  const currentRecipe = recipes[currentRecipeIndex % TOTAL_RECIPES]

  function handleStartGame() {
    setScreen('gameMain')
  }

  function handleGameBegin() {
    setScreen('gamePlay')
  }

  function handleGameComplete(result: GameResult) {
    setGameResult(result)
    setPlaysRemaining(prev => Math.max(0, prev - 1))
    setScreen('result')
  }

  function handleGoToPurchase() {
    const coupon = gameResult?.coupon ?? coupons[currentRecipeIndex % coupons.length]
    setPurchaseCoupon(coupon)
    setScreen('purchase')
  }

  function handlePlayAgain() {
    setCurrentRecipeIndex(prev => (prev + 1) % TOTAL_RECIPES)
    setGameResult(null)
    setScreen('gameMain')
  }

  function handleBackToHome() {
    setGameResult(null)
    setPurchaseCoupon(null)
    setScreen('home')
  }

  function handleBackFromPurchase() {
    setScreen('result')
  }

  return (
    <div className="phone-frame">
      {screen === 'home' && (
        <HomeScreen onStartGame={handleStartGame} />
      )}

      {screen === 'gameMain' && (
        <GameMainScreen
          playsRemaining={playsRemaining}
          onBack={handleBackToHome}
          onStart={handleGameBegin}
        />
      )}

      {screen === 'gamePlay' && (
        <GamePlayScreen
          key={currentRecipeIndex}
          recipe={currentRecipe}
          onComplete={handleGameComplete}
        />
      )}

      {screen === 'result' && gameResult && (
        <ResultScreen
          result={gameResult}
          onPurchase={handleGoToPurchase}
          onPlayAgain={handlePlayAgain}
          playsRemaining={playsRemaining}
        />
      )}

      {screen === 'purchase' && purchaseCoupon && (
        <PurchaseScreen
          coupon={purchaseCoupon}
          onBack={handleBackFromPurchase}
          onHome={handleBackToHome}
        />
      )}
    </div>
  )
}
