export type Screen = 'home' | 'gameMain' | 'gamePlay' | 'result' | 'purchase'

export type Grade = 'SSS' | 'SS' | 'S' | 'A' | 'B'

export type Ingredient = 'shot' | 'milk' | 'syrup' | 'ice' | 'whip' | 'topping' | 'water' | 'strawberry'

export type JudgmentType = 'PERFECT' | 'GOOD' | 'MISS'

export interface Recipe {
  id: string
  name: string
  type: 'hot' | 'ice'
  stage: 1 | 2 | 3
  ingredients: Ingredient[]
  timeLimit: number
  color: string
  bgColor: string
  emoji: string
  description: string
}

export interface Coupon {
  id: string
  brand: string
  name: string
  discount: number
  discountType: 'amount' | 'percent'
  originalPrice: number
  discountedPrice: number
  validDays: number
  available: string
  emoji: string
  color: string
}

export interface Product {
  id: number
  brand: string
  name: string
  price: number
  originalPrice: number
  discount: number
  emoji: string
  tag: string | null
  tagColor: string
}

export interface IngredientFeedback {
  ingredient: Ingredient
  judgment: JudgmentType
  score: number
  timestamp: number
}

export interface GameResult {
  score: number
  grade: Grade
  perfectCount: number
  goodCount: number
  missCount: number
  recipe: Recipe
  coupon: Coupon | null
  currency: number
  timeBonus: number
}

export interface BrandPromo {
  id: number
  brand: string
  tagline: string
  color: string
  textColor: string
  emoji: string
}
