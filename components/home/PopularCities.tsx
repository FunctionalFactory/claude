import Link from "next/link";
import { Button } from "@/components/ui/button";
import CityCard from "@/components/shared/CityCard";
import { getPopularCities } from "@/lib/data/cities";
import { ChevronRight } from "lucide-react";

export default function PopularCities() {
  // 실제 인기 도시 데이터 사용
  const topCities = getPopularCities(6);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">인기 도시</h2>
            <p className="text-muted-foreground">
              노마드들이 가장 많이 선택하는 도시들을 만나보세요
            </p>
          </div>
          <Link href="/cities">
            <Button variant="outline">
              전체 보기
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topCities.map((city) => (
            <CityCard key={city.id} city={city} showRank />
          ))}
        </div>
      </div>
    </section>
  );
}