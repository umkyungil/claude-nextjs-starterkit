# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm install
npm run dev     # 개발 서버 (Turbopack, http://localhost:3000)
npm run build   # 프로덕션 빌드 (Turbopack)
npm run start   # 프로덕션 서버 실행 (build 이후)
npm run lint    # ESLint (next/core-web-vitals + next/typescript)
npx shadcn@latest add <component>   # shadcn/ui 컴포넌트 추가 (예: card input)
```

- 테스트 러너는 설정되어 있지 않습니다. 별도의 타입 검사 스크립트도 없으므로 필요하면 `npx tsc --noEmit` 을 직접 실행합니다.
- `dev`/`build` 모두 `--turbopack` 플래그가 `package.json` 스크립트에 고정되어 있습니다.

## 기술 스택 및 버전 주의점

Next.js 15.5 (App Router) · React 19 · TypeScript(strict) · Tailwind CSS v4 · shadcn/ui · lucide-react. 소스는 모두 `src/` 아래에 있고, import 경로 별칭 `@/*` 는 `./src/*` 를 가리킵니다.

- **Tailwind v4:** `tailwind.config` 파일이 없습니다. 테마 토큰은 `src/app/globals.css` 의 `@theme inline` 블록과 `:root` / `.dark` CSS 변수(oklch)로 정의하고, PostCSS 설정은 `@tailwindcss/postcss` 플러그인 하나뿐입니다. 색상이나 radius 를 바꿀 때는 이 CSS 파일을 수정합니다.
- **다크 모드:** `@custom-variant dark (&:is(.dark *))` 로 `.dark` 클래스 기반입니다. 다크 모드 토글 자체는 아직 구현되어 있지 않습니다.
- **shadcn/ui:** `components.json` 의 스타일은 `radix-nova` 이고 `rsc: true`, 아이콘은 lucide 입니다. 컴포넌트는 `@/components/ui`, 훅은 `@/hooks`, 유틸은 `@/lib/utils` 로 별칭이 잡혀 있습니다(`hooks` 디렉터리는 아직 없음). `globals.css` 가 `shadcn/tailwind.css` 를 import 하므로 `shadcn` 패키지가 런타임 의존성에 포함되어 있습니다.
- **Radix 임포트:** 개별 `@radix-ui/react-*` 패키지가 아니라 통합 패키지 `radix-ui` 를 사용합니다 (예: `import { Slot } from "radix-ui"` 후 `Slot.Root`). 새 컴포넌트에서도 같은 방식을 따릅니다.

## 아키텍처

규모가 작은 스타터 킷이며, 핵심 구조는 다음과 같습니다.

- `src/app/layout.tsx` — 루트 레이아웃. `next/font/google` 의 Geist / Geist Mono 를 `--font-geist-sans` / `--font-geist-mono` CSS 변수로 노출하고, `globals.css` 의 `--font-sans` / `--font-mono` 가 이를 참조합니다. `<html lang="ko">` 로 고정되어 있습니다.
- `src/app/page.tsx` — 홈 페이지(서버 컴포넌트).
- `src/components/ui/button.tsx` — shadcn 컴포넌트의 표준 패턴: `cva` 로 variant/size 를 정의하고, `asChild` 가 true 이면 `Slot.Root` 로 렌더링하며, `data-slot` / `data-variant` / `data-size` 속성을 부여합니다. 새 UI 컴포넌트도 이 패턴을 따릅니다.
- `src/lib/utils.ts` — `cn` 은 일반적인 `clsx` + `tailwind-merge` 직접 구현이 아니라 **`cn` npm 패키지를 그대로 재수출**합니다. `clsx` / `tailwind-merge` 는 의존성에 없습니다.

## 저장소 메모

- 이 디렉터리(`claude-nextjs-starterkit`)가 프로젝트 루트이며, 상위 `C:\work\courses` 는 git 저장소가 아닙니다.
- 환경 변수나 API 라우트, 데이터 계층은 아직 없습니다.
