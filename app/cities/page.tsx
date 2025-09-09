import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CityCard from "@/components/shared/CityCard";
import { cities, getAllRegions, searchCities, filterCitiesByRegion, filterCitiesByBudget, sortCities } from "@/lib/data/cities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List } from "lucide-react";

export const metadata: Metadata = {
  title: "도시탐색 - 한국의 모든 노마드 도시를 한 눈에",
  description: "52개 한국 도시의 노마드 생활 정보를 비교하고 탐색하세요. 생활비, 인프라, 평점 등 다양한 조건으로 필터링하여 완벽한 도시를 찾아보세요.",
  keywords: ["한국 노마드", "도시 탐색", "워케이션", "한달살기", "노마드 도시", "코워킹"],
};

export default function CitiesPage() {
  // 실제 도시 데이터 사용
  const allCities = cities;
  const regions = getAllRegions();

  const filterOptions = [
    { label: "전체", value: "all" },
    { label: "바다 근처", value: "ocean" },
    { label: "저렴한", value: "budget" },
    { label: "카페 많은", value: "cafe" },
    { label: "교통편리", value: "transport" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">도시 탐색</h1>
          <p className="text-lg text-muted-foreground">
            {allCities.length}개 도시에서 당신에게 완벽한 노마드 도시를 찾아보세요
          </p>
        </div>

        {/* 검색 및 필터 섹션 */}
        <div className="mb-8 space-y-4">
          {/* 검색바 */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="도시명, 지역, 태그로 검색하세요..."
              className="pl-10 h-12 text-base"
            />
          </div>

          {/* 필터 옵션들 */}
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              필터
            </Button>
            {filterOptions.map((option) => (
              <Badge 
                key={option.value}
                variant="secondary"
                className="px-3 py-1 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {option.label}
              </Badge>
            ))}
          </div>

          {/* 지역별 필터 */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground mr-2">지역:</span>
            <Badge variant="outline" className="cursor-pointer">전체</Badge>
            {regions.map((region) => (
              <Badge 
                key={region}
                variant="outline"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {region}
              </Badge>
            ))}
          </div>
        </div>

        {/* 정렬 및 뷰 옵션 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {allCities.length}개 도시
            </span>
            <select className="text-sm border rounded px-2 py-1">
              <option>인기순</option>
              <option>평점순</option>
              <option>가격순</option>
              <option>리뷰순</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Grid className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* 도시 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {allCities.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>

        {/* 페이지네이션 */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              이전
            </Button>
            <Button variant="default" size="sm">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">
              다음
            </Button>
          </div>
        </div>

        {/* 추가 정보 섹션 */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">{allCities.length}+</div>
            <p className="text-muted-foreground">검증된 노마드 도시</p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">12,483</div>
            <p className="text-muted-foreground">실제 노마드 리뷰</p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">1,847</div>
            <p className="text-muted-foreground">활성 노마드 사용자</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}