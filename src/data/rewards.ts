import type { Grade, GameResult, Recipe } from '../types'
import { coupons, couponByRecipe } from './coupons'

export const gradeConfig: Record<Grade, {
  label: string
  color: string
  bgColor: string
  emoji: string
  message: string
  minScore: number
}> = {
  SSS: {
    label: 'SSS',
    color: '#FF6B35',
    bgColor: '#FFF3EE',
    emoji: '🏆',
    message: '완벽한 바리스타! 최고예요!',
    minScore: 3000,
  },
  SS: {
    label: 'SS',
    color: '#9C27B0',
    bgColor: '#F3E5F5',
    emoji: '⭐',
    message: '훌륭해요! 실력이 대단한걸요!',
    minScore: 2400,
  },
  S: {
    label: 'S',
    color: '#1976D2',
    bgColor: '#E3F2FD',
    emoji: '✨',
    message: '잘 했어요! 조금만 더 연습해봐요!',
    minScore: 1800,
  },
  A: {
    label: 'A',
    color: '#388E3C',
    bgColor: '#E8F5E9',
    emoji: '👍',
    message: '좋아요! 계속 도전해봐요!',
    minScore: 1200,
  },
  B: {
    label: 'B',
    color: '#757575',
    bgColor: '#F5F5F5',
    emoji: '😊',
    message: '참여 보상을 획득했어요!',
    minScore: 0,
  },
}

export function calcGrade(score: number): Grade {
  if (score >= 3000) return 'SSS'
  if (score >= 2400) return 'SS'
  if (score >= 1800) return 'S'
  if (score >= 1200) return 'A'
  return 'B'
}

export function calcReward(grade: Grade, recipe: Recipe): GameResult['coupon'] {
  const couponId = couponByRecipe[recipe.id]
  const coupon = coupons.find(c => c.id === couponId) ?? null

  if (grade === 'SSS') return coupon
  if (grade === 'SS') return Math.random() < 0.4 ? coupon : null
  return null
}

export function calcCurrency(grade: Grade, score: number): number {
  const base: Record<Grade, number> = { SSS: 500, SS: 300, S: 150, A: 80, B: 30 }
  return base[grade] + Math.floor(score / 100) * 5
}
