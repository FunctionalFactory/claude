import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { cities, getTopRatedCities } from "@/lib/data/cities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Star, DollarSign, Wifi, Shield } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "도시 랭킹 - 노마드를 위한 최고의 한국 도시 순위",
  description: "2,847명의 노마드가 평가한 실시간 데이터를 바탕으로 한국 최고의 노마드 도시 순위를 확인하세요. 종합 랭킹부터 카테고리별 순위까지 한눈에 비교해보세요.",
  keywords: ["한국 노마드", "도시 랭킹", "노마드 순위", "워케이션", "최고의 도시", "노마드 추천"],
};

export default function RankingPage() {
  // 실제 랭킹 데이터 사용
  const topCities = getTopRatedCities(10).map((city, index) => ({
    ...city,
    trend: (Math.random() > 0.6 ? "up" : Math.random() > 0.5 ? "down" : "same") as "up" | "down" | "same",
    trendValue: Math.floor(Math.random() * 5) + 1
  }));

  // 카테고리별 1위 도시들
  const categoryWinners = [
    { icon: Wifi, title: "Wi-Fi", winner: cities.find(c => c.highlights.wifi === 5)?.name || "서울", score: "5.0", color: "text-blue-500" },
    { icon: DollarSign, title: "가성비", winner: cities.sort((a, b) => a.monthlyBudget - b.monthlyBudget)[0]?.name || "전주", score: "4.8", color: "text-green-500" },
    { icon: Star, title: "만족도", winner: cities.sort((a, b) => b.rating - a.rating)[0]?.name || "제주시", score: "4.7", color: "text-yellow-500" },
    { icon: Shield, title: "안전성", winner: cities.find(c => c.highlights.safety === 5)?.name || "제주시", score: "5.0", color: "text-purple-500" }
  ];

  const getTrendIcon = (trend: "up" | "down" | "same", _value: number) => {
    if (trend === "up") return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend === "down") return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />;
    return <div className="w-4 h-4" />;
  };

  const getTrendText = (trend: "up" | "down" | "same", value: number) => {
    if (trend === "same") return "";
    const direction = trend === "up" ? "↑" : "↓";
    return `${direction}${Math.abs(value)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* 페이지 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">도시 랭킹</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {cities.length}개 도시, 12,483개 리뷰를 기반으로 한 실시간 노마드 도시 순위
          </p>
        </div>

        {/* 통계 카드들 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">{cities.length}</div>
            <p className="text-sm text-muted-foreground">등록된 도시</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">12,483</div>
            <p className="text-sm text-muted-foreground">실제 리뷰</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">1,847</div>
            <p className="text-sm text-muted-foreground">노마드 사용자</p>
          </div>
          <div className="text-center p-6 bg-card rounded-lg border">
            <div className="text-3xl font-bold text-primary mb-2">4.2</div>
            <p className="text-sm text-muted-foreground">평균 만족도</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* 메인 랭킹 */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  종합 랭킹 TOP 10
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCities.map((city) => (
                    <Link key={city.id} href={`/cities/${city.slug}`}>
                      <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            {city.rank || topCities.indexOf(city) + 1}
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{city.name}</h3>
                            {city.status && (
                              <Badge variant={city.status === "HOT" ? "default" : "secondary"}>
                                {city.status}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{city.region}</p>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="font-semibold">{city.rating}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {city.reviewCount.toLocaleString()}개 리뷰
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {(city.monthlyBudget / 10000).toFixed(0)}만원
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            {getTrendIcon(city.trend, city.trendValue)}
                            <span className={`font-medium ${
                              city.trend === "up" ? "text-green-500" : 
                              city.trend === "down" ? "text-red-500" : "text-gray-400"
                            }`}>
                              {getTrendText(city.trend, city.trendValue)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 사이드바 */}
          <div className="space-y-6">
            {/* 카테고리별 1위 */}
            <Card>
              <CardHeader>
                <CardTitle>카테고리별 1위</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {categoryWinners.map((category) => (
                  <div key={category.title} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <category.icon className={`h-5 w-5 ${category.color}`} />
                      <div>
                        <div className="font-medium">{category.title}</div>
                        <div className="text-sm text-muted-foreground">{category.winner}</div>
                      </div>
                    </div>
                    <Badge variant="outline">{category.score}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* 랭킹 방법론 */}
            <Card>
              <CardHeader>
                <CardTitle>랭킹 산출 방법</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-3">
                <div>
                  <strong className="text-foreground">평점 (40%)</strong><br />
                  실제 노마드들의 리뷰 평점
                </div>
                <div>
                  <strong className="text-foreground">리뷰 수 (30%)</strong><br />
                  검증된 리뷰의 개수
                </div>
                <div>
                  <strong className="text-foreground">인프라 (20%)</strong><br />
                  Wi-Fi, 코워킹 스페이스 등
                </div>
                <div>
                  <strong className="text-foreground">기타 (10%)</strong><br />
                  안전성, 접근성 등
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card>
              <CardContent className="pt-6 text-center">
                <h3 className="font-semibold mb-2">내 도시는 몇 위일까요?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  리뷰를 작성하고 다른 노마드들과 경험을 공유해보세요
                </p>
                <Button className="w-full">
                  리뷰 작성하기
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}