import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, MapPin, Star, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "검색 결과 - Korea Nomad",
  description: "한국 노마드 도시, 리뷰, 커뮤니티 게시글을 통합 검색하여 원하는 정보를 빠르게 찾아보세요.",
  keywords: ["한국 노마드", "검색", "도시 검색", "리뷰 검색", "통합 검색"],
};

interface SearchResult {
  type: "city" | "review" | "community";
  id: string;
  title: string;
  content: string;
  url: string;
  metadata: {
    author?: string;
    rating?: number;
    region?: string;
    createdAt?: string;
    replies?: number;
    views?: number;
  };
}

function SearchContent() {
  // 검색 결과 모의 데이터
  const searchResults: SearchResult[] = [
    {
      type: "city",
      id: "busan",
      title: "부산",
      content: "해운대 해변과 함께하는 완벽한 워케이션 도시. 바다를 보면서 일할 수 있는 코워킹 스페이스가 정말 많아요.",
      url: "/cities/busan",
      metadata: {
        region: "부산광역시",
        rating: 4.5
      }
    },
    {
      type: "review",
      id: "review-1",
      title: "부산 해운대에서의 완벽한 워케이션 후기",
      content: "3개월간 부산에서 머물며 느낀 점을 솔직하게 공유합니다. 바다를 보면서 일할 수 있는 환경이 정말 좋았고...",
      url: "/reviews/review-1",
      metadata: {
        author: "김노마드",
        rating: 5,
        createdAt: "2시간 전"
      }
    },
    {
      type: "community",
      id: "community-1",
      title: "부산에서 한달살기 시작하는데 준비물 추천해주세요!",
      content: "다음 달부터 부산 해운대에서 첫 한달살기를 시작하려고 하는데, 꼭 챙겨가야 할 것들이 있을까요?",
      url: "/community/community-1",
      metadata: {
        author: "노마드초보",
        replies: 12,
        views: 234,
        createdAt: "4시간 전"
      }
    },
    {
      type: "city",
      id: "jeju",
      title: "제주시",
      content: "한라산과 바다를 동시에 즐길 수 있는 최고의 노마드 도시. 자연 속에서의 평온한 업무 환경을 제공합니다.",
      url: "/cities/jeju",
      metadata: {
        region: "제주특별자치도",
        rating: 4.7
      }
    },
    {
      type: "review",
      id: "review-2",
      title: "제주도 한달살기 솔직 후기 - 예상보다 비쌌지만 만족",
      content: "처음 제주도에서 한달살기를 해봤는데, 생각보다 비용이 많이 들었지만 그만큼 얻은 게 많았어요.",
      url: "/reviews/review-2",
      metadata: {
        author: "제주러버",
        rating: 4,
        createdAt: "5시간 전"
      }
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "city": return <MapPin className="h-4 w-4" />;
      case "review": return <Star className="h-4 w-4" />;
      case "community": return <MessageCircle className="h-4 w-4" />;
      default: return <Search className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "city": return "text-blue-600 bg-blue-100";
      case "review": return "text-yellow-600 bg-yellow-100";
      case "community": return "text-green-600 bg-green-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case "city": return "도시";
      case "review": return "리뷰";
      case "community": return "커뮤니티";
      default: return "검색";
    }
  };

  return (
    <>
      {/* 검색 헤더 */}
      <section className="bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
              🔍 검색 결과
            </h1>
            <p className="text-muted-foreground text-lg">
              &ldquo;부산&rdquo;에 대한 검색 결과 {searchResults.length}개를 찾았습니다
            </p>
          </div>

          {/* 재검색 */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="다시 검색해보세요..."
              defaultValue="부산"
              className="pl-12 pr-4 h-12 text-lg"
            />
            <Button className="absolute right-2 top-1/2 h-8 -translate-y-1/2">
              검색
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 md:px-6 py-8">
        {/* 필터바 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              총 {searchResults.length}개 결과
            </span>
            <div className="flex space-x-2">
              <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                전체
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                도시 (2)
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                리뷰 (2)
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                커뮤니티 (1)
              </Badge>
            </div>
          </div>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            필터
          </Button>
        </div>

        {/* 검색 결과 */}
        <div className="space-y-6">
          {searchResults.map((result) => (
            <Card key={`${result.type}-${result.id}`} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="space-y-3">
                  {/* 타입 배지 */}
                  <div className="flex items-center space-x-2">
                    <Badge className={`text-xs ${getTypeColor(result.type)}`}>
                      <span className="flex items-center space-x-1">
                        {getTypeIcon(result.type)}
                        <span>{getTypeName(result.type)}</span>
                      </span>
                    </Badge>
                    {result.metadata.region && (
                      <span className="text-xs text-muted-foreground">
                        {result.metadata.region}
                      </span>
                    )}
                  </div>

                  {/* 제목 */}
                  <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                    {result.title}
                  </h3>

                  {/* 내용 */}
                  <p className="text-muted-foreground line-clamp-2">
                    {result.content}
                  </p>

                  {/* 메타데이터 */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      {result.metadata.author && (
                        <span>by {result.metadata.author}</span>
                      )}
                      {result.metadata.rating && (
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span>{result.metadata.rating}</span>
                        </div>
                      )}
                      {result.metadata.replies !== undefined && (
                        <span>댓글 {result.metadata.replies}</span>
                      )}
                      {result.metadata.views && (
                        <span>조회 {result.metadata.views}</span>
                      )}
                    </div>
                    {result.metadata.createdAt && (
                      <span>{result.metadata.createdAt}</span>
                    )}
                  </div>

                  {/* URL */}
                  <div className="text-xs text-muted-foreground">
                    korea-nomad.com{result.url}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 더보기 */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            더 많은 결과 보기
          </Button>
        </div>

        {/* 검색 팁 */}
        <Card className="mt-12">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">🔍 검색 팁</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• <strong>도시명으로 검색:</strong> &ldquo;부산&rdquo;, &ldquo;제주&rdquo;, &ldquo;강릉&rdquo; 등</p>
              <p>• <strong>키워드로 검색:</strong> &ldquo;바다&rdquo;, &ldquo;카페&rdquo;, &ldquo;저렴한&rdquo;, &ldquo;코워킹&rdquo; 등</p>
              <p>• <strong>조합 검색:</strong> &ldquo;부산 카페&rdquo;, &ldquo;제주 한달살기&rdquo; 등</p>
              <p>• <strong>영어 검색:</strong> &ldquo;Busan&rdquo;, &ldquo;Jeju&rdquo;, &ldquo;Seoul&rdquo; 등도 지원</p>
            </div>
          </CardContent>
        </Card>

        {/* 관련 검색어 */}
        <div className="mt-8">
          <h3 className="font-semibold mb-4">🔗 관련 검색어</h3>
          <div className="flex flex-wrap gap-2">
            {["부산 워케이션", "부산 코워킹", "해운대 노마드", "부산 한달살기", "부산 카페"].map((keyword) => (
              <Badge key={keyword} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                {keyword}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <Suspense fallback={
          <div className="container mx-auto max-w-4xl px-4 md:px-6 py-20 text-center">
            <div className="text-lg">검색 중...</div>
          </div>
        }>
          <SearchContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}