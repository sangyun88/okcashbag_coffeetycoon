import type { Coupon } from '../types'

export const coupons: Coupon[] = [
  {
    id: 'mega-vanilla-latte',
    brand: '메가커피',
    name: '메가 바닐라라떼',
    discount: 1000,
    discountType: 'amount',
    originalPrice: 4500,
    discountedPrice: 3500,
    validDays: 30,
    available: '전국 매장 사용 가능',
    emoji: '☕',
    color: '#FF6B35',
  },
  {
    id: 'mega-americano',
    brand: '메가커피',
    name: '메가 아이스 아메리카노',
    discount: 500,
    discountType: 'amount',
    originalPrice: 2000,
    discountedPrice: 1500,
    validDays: 30,
    available: '전국 매장 사용 가능',
    emoji: '☕',
    color: '#5D4037',
  },
  {
    id: 'mega-strawberry',
    brand: '메가커피',
    name: '메가 딸기라떼',
    discount: 1000,
    discountType: 'amount',
    originalPrice: 5000,
    discountedPrice: 4000,
    validDays: 30,
    available: '전국 매장 사용 가능',
    emoji: '🍓',
    color: '#E91E63',
  },
]

export const couponByRecipe: Record<string, string> = {
  'iced-americano': 'mega-americano',
  'vanilla-latte': 'mega-vanilla-latte',
  'strawberry-latte': 'mega-strawberry',
}
