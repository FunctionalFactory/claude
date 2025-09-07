import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  const quickFilters = [
    { label: "💰 저렴한 도시", emoji: "💰" },
    { label: "🌊 바다 근처", emoji: "🌊" },
    { label: "🏛️ 역사 도시", emoji: "🏛️" },
    { label: "🎯 IT 허브", emoji: "🎯" },
  ];

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 md:py-32">
      {/* 배경 장식 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-blue-100 opacity-20 blur-3xl" />
        <div className="absolute -bottom-32 -left-40 h-96 w-96 rounded-full bg-green-100 opacity-20 blur-3xl" />
      </div>

      <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          {/* 이모지 헤더 */}
          <div className="mb-6 text-4xl md:text-6xl">
            🏢🌊🏛️ 
            <span className="mx-4">✨</span>
            🌸🍃🏔️
          </div>

          {/* 메인 타이틀 */}
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            당신에게 완벽한{" "}
            <span className="text-primary">한국 도시</span>를<br className="hidden sm:inline" />
            찾아보세요
          </h1>

          {/* 서브 타이틀 */}
          <p className="mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            &ldquo;대한민국 어디에서든 노마드 라이프를 시작하세요&rdquo;
          </p>

          {/* 검색창 */}
          <div className="mb-8 w-full max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="어떤 도시를 찾고 계신가요?"
                className="h-14 pl-12 pr-20 text-lg shadow-lg"
              />
              <Button
                size="sm"
                className="absolute right-2 top-1/2 h-10 -translate-y-1/2"
              >
                🔎 검색
              </Button>
            </div>
          </div>

          {/* 빠른 필터 */}
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {quickFilters.map((filter) => (
              <Badge
                key={filter.label}
                variant="secondary"
                className="cursor-pointer px-4 py-2 text-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {filter.label}
              </Badge>
            ))}
          </div>

          {/* CTA 버튼들 */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="px-8">
              🌍 도시 둘러보기
            </Button>
            <Button variant="outline" size="lg" className="px-8">
              📊 인기 랭킹 보기
            </Button>
          </div>

          {/* 통계 미리보기 */}
          <div className="mt-16 grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            <div>
              <div className="text-2xl font-bold text-primary md:text-3xl">52</div>
              <div className="text-sm text-muted-foreground">등록 도시</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary md:text-3xl">12,483</div>
              <div className="text-sm text-muted-foreground">총 리뷰 수</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary md:text-3xl">4.2★</div>
              <div className="text-sm text-muted-foreground">평균 만족도</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary md:text-3xl">1,847</div>
              <div className="text-sm text-muted-foreground">활성 노마드</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}