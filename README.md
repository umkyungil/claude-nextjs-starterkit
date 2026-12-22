# Next.js Starter Kit

웹 개발을 빠르게 시작할 수 있는 최소 구성의 스타터 킷입니다.

## 기술 스택

- [Next.js 15](https://nextjs.org) (App Router)
- TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (`tailwind.config` 파일 없음 — `src/app/globals.css` 에서 CSS 로 설정)
- [shadcn/ui](https://ui.shadcn.com)
- [lucide-react](https://lucide.dev)

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 스크립트

| 명령어          | 설명                    |
| --------------- | ----------------------- |
| `npm run dev`   | 개발 서버 실행          |
| `npm run build` | 프로덕션 빌드           |
| `npm run start` | 프로덕션 서버 실행      |
| `npm run lint`  | ESLint 검사             |

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add card input
```

컴포넌트는 `src/components/ui` 에 추가되며, 설정은 `components.json` 에서 관리합니다.

## 폴더 구조

```
src/
├── app/               # App Router (layout, page, globals.css)
├── components/ui/     # shadcn/ui 컴포넌트
└── lib/utils.ts       # cn() 클래스 병합 유틸
```
