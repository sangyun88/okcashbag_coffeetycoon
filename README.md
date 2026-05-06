# ☕ Coffee Tycoon — 바리스타 미니게임 MVP

커피 프랜차이즈 e쿠폰 서비스에 내장되는 **Playable Commerce** 미니게임 프로토타입입니다.
게임으로 커피를 제조하고, 보상 쿠폰으로 실제 구매까지 이어지는 UX 플로우를 구현합니다.

---

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속.  
모바일 화면 시뮬레이션: Chrome DevTools → 390px 폭 기기로 설정 권장.

---

## 화면 흐름

```
HOME → GAME MAIN → GAME PLAY → RESULT → PURCHASE
```

| 화면 | 핵심 목적 |
|------|-----------|
| HOME | 게임 유입 + e쿠폰 상품 노출 |
| GAME MAIN | 오늘의 레시피 안내 + 게임 시작 |
| GAME PLAY | 실시간 커피 제조 (타이머 + 재료 클릭 + 샷 게이지) |
| RESULT | 등급/보상 확인 + 구매 CTA |
| PURCHASE | e쿠폰 상품 상세 + 구매 완료 |

---

## 게임 규칙

### 플레이 제한
- 하루 기본 3회 무료 플레이
- 광고 시청(1회) 또는 친구 3명 공유 시 추가 플레이 획득

### 레시피 (난이도 순)
1. **아이스 아메리카노** (EASY, 15초) — 샷 + 물 + 얼음
2. **아이스 바닐라라떼** (MEDIUM, 20초) — 샷 + 우유 + 시럽 + 얼음
3. **딸기라떼** (HARD, 25초) — 딸기 + 우유 + 얼음 + 휘핑

### 점수 시스템
| 판정 | 점수 |
|------|------|
| PERFECT | +300 |
| GOOD | +150 |
| MISS | +0 |
| PERFECT 2연속 콤보 | +200 추가 |
| PERFECT 3연속 콤보 | +500 추가 |
| 시간 보너스 | 남은 초 × 30 |

### 등급 기준
| 등급 | 최소 점수 | 보상 |
|------|-----------|------|
| SSS | 3,000 | 할인 쿠폰 100% + 보너스 재화 |
| SS | 2,400 | 할인 쿠폰 40% 확률 |
| S | 1,800 | 랜덤 보상 |
| A | 1,200 | 기본 재화 |
| B | 0 | 참여 보상 |

---

## 구현 범위 (MVP)

### 포함
- [x] 5개 화면 전환 플로우 (HOME → GAME MAIN → GAME PLAY → RESULT → PURCHASE)
- [x] 15초 카운트다운 타이머
- [x] 샷 추출 게이지 타이밍 액션 (PERFECT / GOOD / MISS 판정)
- [x] 재료 클릭 기반 커피 제조 + 컵 레이어 시각화
- [x] 콤보 시스템 + 점수 계산
- [x] 등급별 보상 정책 (쿠폰 지급 확률 포함)
- [x] 추가 플레이 UI (광고 시청 / 친구 공유 3명)
- [x] 구매 완료 토스트 + 완료 상태 표시
- [x] 목업 데이터 분리 (`src/data/`)

### 제외 (MVP 외)
- 성장 시스템 / 출석 보상 / 랭킹전
- 실제 결제 연동
- 백엔드 / DB 연동
- 시즌 이벤트 / 멀티플레이

---

## 프로젝트 구조

```
src/
├── types/index.ts          # 타입 정의
├── data/
│   ├── recipes.ts          # 레시피 + 재료 데이터
│   ├── coupons.ts          # 쿠폰 목업 데이터
│   ├── products.ts         # e쿠폰 상품 + 브랜드 프로모션
│   └── rewards.ts          # 등급 계산 + 보상 로직
└── components/
    └── screens/
        ├── HomeScreen.tsx
        ├── GameMainScreen.tsx
        ├── GamePlayScreen.tsx
        ├── ResultScreen.tsx
        └── PurchaseScreen.tsx
```

---

## 기술 스택

- **React 19 + TypeScript** (Vite)
- **Tailwind CSS 3** — 모바일 우선 스타일링
- **React State** — 상태 관리 (외부 라이브러리 없음)
- **백엔드/DB 없음** — 목업 데이터만 사용
