import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Star, Heart, ThumbsUp, MapPin, Calendar, Filter, Search, Plus } from "lucide-react";

export const metadata: Metadata = {
  title: "리뷰 - 실제 노마드들의 생생한 도시 후기",
  description: "12,483개의 실제 노마드 리뷰로 한국 도시들을 자세히 알아보세요. 생활비, 인프라, 문화 등 실제 경험담을 바탕으로 한 솔직한 평가를 확인할 수 있습니다.",
  keywords: ["한국 노마드", "도시 리뷰", "노마드 후기", "실제 경험", "도시 평가", "워케이션 리뷰"],
};

interface Review {
  id: string;
  user: {
    name: string;
    avatar?: string;
    badge?: string;
    nomadLevel: number;
  };
  city: {
    name: string;
    region: string;
  };
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  createdAt: string;
  duration: string;
  budget: number;
  likes: number;
  helpful: number;
  tags: string[];
  photos?: string[];
}

export default function ReviewsPage() {
  const reviews: Review[] = [
    {
      id: "1",
      user: {
        name: "김노마드",
        badge: "베테랑",
        nomadLevel: 15
      },
      city: {
        name: "부산",
        region: "부산광역시"
      },
      rating: 5,
      title: "해운대에서의 완벽한 워케이션 후기 - 3개월간의 경험",
      content: "부산에서 3개월간 머물며 느낀 점을 솔직하게 공유합니다. 바다를 보면서 일할 수 있는 환경이 정말 좋았고, 특히 해운대 근처의 코워킹 스페이스들이 잘 되어 있어서 업무에 집중할 수 있었습니다.",
      pros: ["바다 근처 코워킹 스페이스", "좋은 교통 접근성", "다양한 맛집", "활발한 노마드 커뮤니티"],
      cons: ["여름철 관광객 많음", "숙소비 상승", "태풍 시즌 주의"],
      createdAt: "2시간 전",
      duration: "3개월",
      budget: 1850000,
      likes: 24,
      helpful: 18,
      tags: ["바다", "코워킹", "장기거주", "추천"]
    },
    {
      id: "2",
      user: {
        name: "제주러버",
        badge: "프로",
        nomadLevel: 8
      },
      city: {
        name: "제주시",
        region: "제주특별자치도"
      },
      rating: 4,
      title: "제주도 한달살기 솔직 후기 - 예상보다 비쌌지만 만족",
      content: "처음 제주도에서 한달살기를 해봤는데, 생각보다 비용이 많이 들었지만 그만큼 얻은 게 많았어요. 특히 아침에 한라산을 보면서 커피 마시는 기분은 정말 최고였습니다.",
      pros: ["아름다운 자연 경관", "깨끗한 공기", "독특한 카페 문화", "힐링 효과"],
      cons: ["높은 생활비", "제한적인 교통", "바람이 많이 붐", "겨울철 추위"],
      createdAt: "5시간 전",
      duration: "1개월",
      budget: 2400000,
      likes: 31,
      helpful: 25,
      tags: ["자연", "힐링", "비쌈", "단기"]
    },
    {
      id: "3",
      user: {
        name: "강릉마스터",
        badge: "베테랑",
        nomadLevel: 12
      },
      city: {
        name: "강릉",
        region: "강원도"
      },
      rating: 4,
      title: "커피의 도시 강릉에서 2개월간 워케이션 후기",
      content: "커피를 좋아하는 노마드라면 강릉을 꼭 추천하고 싶어요. 안목해변 근처 카페들은 뷰도 좋고 작업하기에도 완벽합니다. 다만 겨울엔 너무 추워서 여름에 가시는 것을 추천합니다.",
      pros: ["최고의 커피 문화", "바다 뷰 카페", "조용한 분위기", "저렴한 숙소"],
      cons: ["겨울철 추위", "대중교통 불편", "코워킹 스페이스 부족"],
      createdAt: "1일 전",
      duration: "2개월",
      budget: 1550000,
      likes: 19,
      helpful: 22,
      tags: ["커피", "바다", "조용함", "겨울주의"]
    },
    {
      id: "4",
      user: {
        name: "전주탐험가",
        nomadLevel: 3
      },
      city: {
        name: "전주",
        region: "전라북도"
      },
      rating: 4,
      title: "전주 한옥마을 근처에서의 특별한 한 달",
      content: "전주는 정말 독특한 매력이 있는 도시예요. 한옥마을 근처에서 지내면서 전통과 현대가 조화된 분위기를 만끽했습니다. 맛집도 정말 많고 생활비도 부담스럽지 않았어요.",
      pros: ["저렴한 생활비", "풍부한 전통문화", "맛집 천국", "친절한 사람들"],
      cons: ["코워킹 시설 부족", "교통 불편", "엔터테인먼트 제한적"],
      createdAt: "2일 전",
      duration: "1개월",
      budget: 1320000,
      likes: 15,
      helpful: 12,
      tags: ["전통", "맛집", "저렴", "문화"]
    },
    {
      id: "5",
      user: {
        name: "서울러",
        badge: "신규",
        nomadLevel: 1
      },
      city: {
        name: "서울 홍대",
        region: "서울특별시"
      },
      rating: 3,
      title: "홍대에서의 첫 노마드 경험 - 자극적이지만 비싸요",
      content: "첫 노마드 생활을 홍대에서 시작했는데, 정말 자극적이고 재미있는 경험이었어요. 24시간 언제든 카페나 코워킹 스페이스를 이용할 수 있고, 네트워킹 기회도 많았습니다.",
      pros: ["24시간 운영 시설", "활발한 네트워킹", "편리한 교통", "다양한 문화생활"],
      cons: ["높은 생활비", "소음 문제", "경쟁이 치열함", "스트레스"],
      createdAt: "3일 전",
      duration: "1개월",
      budget: 3100000,
      likes: 8,
      helpful: 6,
      tags: ["도시", "네트워킹", "비쌈", "초보"]
    }
  ];

  const filterOptions = [
    { label: "전체", value: "all" },
    { label: "⭐ 5점", value: "5star" },
    { label: "💰 가성비", value: "budget" },
    { label: "🏖️ 바다", value: "beach" },
    { label: "☕ 카페", value: "cafe" }
  ];

  const getNomadLevelBadge = (level: number) => {
    if (level >= 10) return { text: "베테랑", color: "bg-purple-500 text-white" };
    if (level >= 5) return { text: "프로", color: "bg-blue-500 text-white" };
    if (level >= 1) return { text: "신규", color: "bg-green-500 text-white" };
    return { text: "입문", color: "bg-gray-500 text-white" };
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* 페이지 헤더 */}
        <section className="bg-gradient-to-b from-muted/50 to-background py-12">
          <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                📝 리뷰
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                12,483개의 실제 노마드 리뷰로 한국 도시들을 자세히 알아보세요
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="px-8">
                  <Plus className="h-5 w-5 mr-2" />
                  리뷰 작성하기
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto max-w-7xl px-4 md:px-6 py-8">
          {/* 검색 및 필터 */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="도시명이나 키워드로 리뷰 검색..."
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                필터
              </Button>
            </div>

            {/* 필터 태그 */}
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <Badge
                  key={option.value}
                  variant="secondary"
                  className="cursor-pointer px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {option.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* 통계 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="text-center p-4">
              <div className="text-2xl font-bold text-primary">12,483</div>
              <div className="text-sm text-muted-foreground">총 리뷰 수</div>
            </Card>
            <Card className="text-center p-4">
              <div className="text-2xl font-bold text-primary">4.2★</div>
              <div className="text-sm text-muted-foreground">평균 평점</div>
            </Card>
            <Card className="text-center p-4">
              <div className="text-2xl font-bold text-primary">52</div>
              <div className="text-sm text-muted-foreground">리뷰된 도시</div>
            </Card>
            <Card className="text-center p-4">
              <div className="text-2xl font-bold text-primary">2,847</div>
              <div className="text-sm text-muted-foreground">리뷰어 수</div>
            </Card>
          </div>

          {/* 리뷰 목록 */}
          <div className="space-y-6">
            {reviews.map((review) => (
              <Card key={review.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* 헤더 */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={review.user.avatar} />
                          <AvatarFallback>
                            {review.user.name.substring(0, 1)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{review.user.name}</h3>
                            <Badge className={`text-xs ${getNomadLevelBadge(review.user.nomadLevel).color}`}>
                              {getNomadLevelBadge(review.user.nomadLevel).text}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              노마드 {review.user.nomadLevel}개월차
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {review.city.name}, {review.city.region}
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">
                              {review.duration} 거주
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? "text-yellow-400 fill-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="ml-2 font-semibold">{review.rating}.0</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {review.createdAt}
                        </div>
                      </div>
                    </div>

                    {/* 제목 */}
                    <h2 className="text-xl font-bold">{review.title}</h2>

                    {/* 내용 */}
                    <p className="text-muted-foreground leading-relaxed">
                      {review.content}
                    </p>

                    {/* 장단점 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-green-600 flex items-center">
                          👍 좋았던 점
                        </h4>
                        <ul className="space-y-1">
                          {review.pros.map((pro, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-center">
                              <span className="w-1 h-1 bg-green-500 rounded-full mr-2" />
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-red-600 flex items-center">
                          👎 아쉬웠던 점
                        </h4>
                        <ul className="space-y-1">
                          {review.cons.map((con, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-center">
                              <span className="w-1 h-1 bg-red-500 rounded-full mr-2" />
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* 예산 */}
                    <div className="bg-muted rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">월 총 생활비</span>
                        <span className="text-lg font-bold text-primary">
                          {Math.round(review.budget / 10000)}만원
                        </span>
                      </div>
                    </div>

                    {/* 태그 */}
                    <div className="flex flex-wrap gap-2">
                      {review.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* 하단 액션 */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                          <Heart className="h-4 w-4" />
                          <span>{review.likes}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                          <ThumbsUp className="h-4 w-4" />
                          <span>도움됨 {review.helpful}</span>
                        </button>
                      </div>
                      <Button variant="outline" size="sm">
                        전체 리뷰 보기
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 더보기 */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              더 많은 리뷰 보기
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}