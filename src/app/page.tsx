import { Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Next.js Starter Kit</h1>
      <p className="text-muted-foreground">
        Next.js 15 · TypeScript · Tailwind CSS v4 · shadcn/ui · lucide-react
      </p>
      <Button>
        <Rocket />
        시작하기
      </Button>
    </main>
  );
}
