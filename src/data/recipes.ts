import type { Recipe } from '../types'

export const recipes: Recipe[] = [
  {
    id: 'iced-americano',
    name: '아이스 아메리카노',
    type: 'ice',
    stage: 1,
    ingredients: ['shot', 'water', 'ice'],
    timeLimit: 15,
    color: '#3D2B1F',
    bgColor: '#E8D5C0',
    emoji: '☕',
    description: '진한 에스프레소에 시원한 얼음을',
  },
  {
    id: 'vanilla-latte',
    name: '아이스 바닐라라떼',
    type: 'ice',
    stage: 2,
    ingredients: ['shot', 'milk', 'syrup', 'ice'],
    timeLimit: 20,
    color: '#7B5C3E',
    bgColor: '#F5E6D3',
    emoji: '🥛',
    description: '달콤한 바닐라 시럽과 부드러운 우유',
  },
  {
    id: 'strawberry-latte',
    name: '딸기라떼',
    type: 'ice',
    stage: 3,
    ingredients: ['strawberry', 'milk', 'ice', 'whip'],
    timeLimit: 25,
    color: '#C2185B',
    bgColor: '#FCE4EC',
    emoji: '🍓',
    description: '새콤달콤 딸기와 휘핑크림의 조화',
  },
]

export const ingredientInfo: Record<string, { label: string; emoji: string; color: string }> = {
  shot:       { label: '샷',    emoji: '☕', color: '#5D4037' },
  milk:       { label: '우유',  emoji: '🥛', color: '#E3F2FD' },
  syrup:      { label: '시럽',  emoji: '🍯', color: '#FFE082' },
  ice:        { label: '얼음',  emoji: '🧊', color: '#B3E5FC' },
  whip:       { label: '휘핑',  emoji: '🍦', color: '#FFF9C4' },
  topping:    { label: '토핑',  emoji: '✨', color: '#F8BBD0' },
  water:      { label: '물',    emoji: '💧', color: '#BBDEFB' },
  strawberry: { label: '딸기',  emoji: '🍓', color: '#F48FB1' },
}

export const allIngredientButtons: string[] = ['shot', 'milk', 'syrup', 'ice', 'whip', 'topping', 'water', 'strawberry']
