import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getCityBySlug, cities } from "@/lib/data/cities";
import { getReviewsByCity, getRecentReviews } from "@/lib/data/reviews";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Heart, 
  Bookmark, 
  MapPin, 
  Clock,
  Users,
  Wifi,
  Coffee,
  Shield,
  DollarSign,
  TrendingUp,
  ChevronLeft,
  Share2,
  ThumbsUp,
  MessageCircle
} from "lucide-react";
import Link from "next/link";

interface CityDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  
  if (!city) {
    return {
      title: "도시를 찾을 수 없습니다 - Korea Nomad"
    };
  }

  return {
    title: `${city.name} (${city.nameEn}) - ${city.province} 노마드 가이드`,
    description: `${city.name}에서의 노마드 생활 가이드. ${city.description} 평점 ${city.rating}/5, 월 예상 생활비 ${city.monthlyBudget.toLocaleString()}원`,
    keywords: [`${city.name} 노마드`, `${city.nameEn}`, `${city.province}`, "워케이션", "한달살기", ...city.tags],
  };
}

export default async function CityDetailPage({ params }: CityDetailPageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  
  if (!city) {
    notFound();
  }

  const cityReviews = getReviewsByCity(city.id);
  const recentReviews = cityReviews.slice(0, 5);

  const highlightItems = [
    { icon: Wifi, label: "Wi-Fi", value: city.highlights.wifi, color: "text-blue-500" },
    { icon: Coffee, label: "코워킹", value: city.highlights.coworking, color: "text-amber-500" },
    { icon: DollarSign, label: "비용", value: city.highlights.cost, color: "text-green-500" },
    { icon: Shield, label: "안전", value: city.highlights.safety, color: "text-red-500" },
    { icon: TrendingUp, label: "문화", value: city.highlights.culture, color: "text-purple-500" },
    { icon: MapPin, label: "교통", value: city.highlights.transport, color: "text-indigo-500" }
  ];

  const budgetBreakdown = [
    { label: "숙박비", value: Math.round(city.monthlyBudget * 0.4), percentage: 40 },
    { label: "식비", value: Math.round(city.monthlyBudget * 0.3), percentage: 30 },
    { label: "교통비", value: Math.round(city.monthlyBudget * 0.1), percentage: 10 },
    { label: "기타", value: Math.round(city.monthlyBudget * 0.2), percentage: 20 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* 히어로 섹션 */}
        <div className="relative h-96 bg-gradient-to-br from-blue-600 via-purple-600 to-green-600">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <Link href="/cities">
                  <Button variant="ghost" size="sm" className="text-white hover:text-white/80 pl-2">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    도시 목록
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" className="text-white hover:text-white/80">
                  <Share2 className="h-4 w-4 mr-2" />
                  공유
                </Button>
              </div>
              
              <h1 className="text-5xl font-bold mb-2">{city.name}</h1>
              <p className="text-xl text-white/90 mb-4">{city.nameEn} • {city.region}</p>
              <p className="text-lg text-white/80 mb-6">{city.description}</p>
              
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-semibold text-lg">{city.rating}</span>
                  <span className="text-white/80">({city.reviewCount.toLocaleString()}개 리뷰)</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  <span className="font-semibold">월 {city.monthlyBudget.toLocaleString()}원</span>
                </div>
                
                {city.rank && (
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    <span className="font-semibold">#{city.rank} 랭킹</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mb-6">
                {city.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-white/20 text-white border-white/30">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-4">
                <Button size="lg" className="bg-white text-black hover:bg-white/90">
                  <Heart className="h-5 w-5 mr-2" />
                  찜하기
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <Bookmark className="h-5 w-5 mr-2" />
                  북마크
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠 */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* 왼쪽 컬럼 - 메인 정보 */}
            <div className="lg:col-span-2 space-y-8">
              {/* 도시 설명 */}
              <Card>
                <CardHeader>
                  <CardTitle>도시 소개</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {city.longDescription || city.description}
                  </p>
                </CardContent>
              </Card>

              {/* 핵심 지표 */}
              <Card>
                <CardHeader>
                  <CardTitle>노마드 핵심 지표</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {highlightItems.map((item) => (
                      <div key={item.label} className="text-center">
                        <div className="mb-2">
                          <item.icon className={`h-8 w-8 mx-auto ${item.color}`} />
                        </div>
                        <div className="text-sm text-muted-foreground mb-1">{item.label}</div>
                        <div className="flex justify-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-4 w-4 ${star <= item.value ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 월간 예산 분석 */}
              <Card>
                <CardHeader>
                  <CardTitle>월간 예산 분석</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {city.monthlyBudget.toLocaleString()}원
                    </div>
                    <div className="text-muted-foreground">평균 월 생활비</div>
                  </div>
                  
                  <div className="space-y-4">
                    {budgetBreakdown.map((item) => (
                      <div key={item.label}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{item.label}</span>
                          <span className="text-sm text-muted-foreground">
                            {item.value.toLocaleString()}원 ({item.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 최근 리뷰들 */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>최근 리뷰 ({cityReviews.length}개)</CardTitle>
                    <Link href={`/cities/${city.slug}/reviews`}>
                      <Button variant="outline" size="sm">모든 리뷰 보기</Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentReviews.map((review) => (
                      <div key={review.id} className="border-b pb-4 last:border-b-0">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-3">
                            <div className="font-medium">{review.user.name}</div>
                            {review.user.isVerified && (
                              <Badge variant="secondary" className="text-xs">인증</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                        </div>
                        <h4 className="font-medium mb-2">{review.title}</h4>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {review.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{review.stayDuration}</span>
                            <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="text-xs">
                              <ThumbsUp className="h-3 w-3 mr-1" />
                              {review.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-xs">
                              <MessageCircle className="h-3 w-3 mr-1" />
                              댓글
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 오른쪽 사이드바 */}
            <div className="space-y-6">
              {/* 기본 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle>기본 정보</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">지역</span>
                    <span>{city.province}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">인구</span>
                    <span>{city.population?.toLocaleString()}명</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">기후</span>
                    <span>{city.climate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">코워킹 스페이스</span>
                    <span>{city.coworkingSpaces}곳</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">여름 평균기온</span>
                    <span>{city.avgTemperature?.summer}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">겨울 평균기온</span>
                    <span>{city.avgTemperature?.winter}°C</span>
                  </div>
                </CardContent>
              </Card>

              {/* 교통 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle>교통 정보</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(city.transportation || {}).map(([key, available]) => (
                      <div key={key} className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${available ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <span className="text-sm">
                          {key === 'subway' ? '지하철' : 
                           key === 'bus' ? '버스' : 
                           key === 'taxi' ? '택시' : 
                           key === 'bike' ? '자전거' : key}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 최적 방문 시기 */}
              {city.bestMonths && (
                <Card>
                  <CardHeader>
                    <CardTitle>최적 방문 시기</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {city.bestMonths.map((month) => (
                        <Badge key={month} variant="outline">
                          {month}월
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* CTA */}
              <Card>
                <CardContent className="pt-6">
                  <Button className="w-full" size="lg">
                    리뷰 작성하기
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    다른 노마드들과 경험을 공유해보세요
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}