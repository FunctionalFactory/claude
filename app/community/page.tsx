import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Eye, Heart, Pin, Plus, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "커뮤니티 - 한국 노마드들의 소통 공간",
  description: "한국 전역의 노마드들과 소통하고 정보를 공유하세요. 질문하고, 경험을 나누고, 새로운 인맥을 만날 수 있는 커뮤니티 공간입니다.",
  keywords: ["한국 노마드", "커뮤니티", "노마드 소통", "정보공유", "질문답변", "모임"],
};

interface CommunityPost {
  id: string;
  type: "question" | "discussion" | "meetup" | "tip";
  title: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    badge?: string;
  };
  createdAt: string;
  replies: number;
  views: number;
  likes: number;
  tags: string[];
  isPinned?: boolean;
  city?: string;
}

export default function CommunityPage() {
  const posts: CommunityPost[] = [
    {
      id: "1",
      type: "meetup",
      title: "🎉 제주도 노마드 모임 (1/15) 참가자 모집중!",
      content: "이번 주말 제주시에서 노마드들과 함께 네트워킹 시간을 가져요! 커피챗부터 코워킹까지 다양한 프로그램을 준비했습니다.",
      author: {
        name: "제주조직위",
        badge: "운영진"
      },
      createdAt: "2시간 전",
      replies: 23,
      views: 456,
      likes: 18,
      tags: ["제주", "모임", "네트워킹", "주말"],
      isPinned: true,
      city: "제주시"
    },
    {
      id: "2",
      type: "question",
      title: "부산에서 한달살기 시작하는데 준비물 추천해주세요!",
      content: "다음 달부터 부산 해운대에서 첫 한달살기를 시작하려고 하는데, 꼭 챙겨가야 할 것들이 있을까요? 특히 업무 관련해서...",
      author: {
        name: "노마드초보",
        badge: "신규"
      },
      createdAt: "4시간 전",
      replies: 12,
      views: 234,
      likes: 8,
      tags: ["부산", "초보", "준비물", "한달살기"],
      city: "부산"
    },
    {
      id: "3",
      type: "tip",
      title: "💡 강릉 안목해변 근처 숨겨진 코워킹 카페 3곳 추천",
      content: "강릉에서 3개월간 지내면서 발견한 진짜 좋은 카페들을 공유합니다. 와이파이 속도, 콘센트, 분위기 모두 완벽한 곳들이에요!",
      author: {
        name: "강릉마스터",
        badge: "베테랑"
      },
      createdAt: "6시간 전",
      replies: 28,
      views: 892,
      likes: 45,
      tags: ["강릉", "카페", "코워킹", "추천"],
      city: "강릉"
    },
    {
      id: "4",
      type: "discussion",
      title: "노마드하면서 가장 힘든 점과 해결방법 공유해요",
      content: "저는 외로움이 가장 힘들더라구요. 특히 저녁 시간에... 여러분은 어떤 어려움이 있고 어떻게 극복하고 계신가요?",
      author: {
        name: "솔직한노마드",
        badge: "프로"
      },
      createdAt: "1일 전",
      replies: 67,
      views: 1204,
      likes: 89,
      tags: ["고민", "솔루션", "경험담", "심리"],
    },
    {
      id: "5",
      type: "question",
      title: "전주 한옥마을 근처 장기 숙소 추천 부탁드려요",
      content: "전주에서 2개월 정도 머물 예정인데, 한옥마을 걸어서 10분 내 거리의 숙소를 찾고 있어요. 주방 시설이 있으면 더 좋겠습니다.",
      author: {
        name: "전주탐방",
      },
      createdAt: "1일 전",
      replies: 8,
      views: 156,
      likes: 3,
      tags: ["전주", "숙소", "장기", "한옥마을"],
      city: "전주"
    },
    {
      id: "6",
      type: "discussion",
      title: "노마드 생활 1년 후기 - 솔직한 장단점",
      content: "작년 1월부터 본격적으로 노마드 생활을 시작해서 벌써 1년이 되었네요. 12개 도시를 경험하면서 느낀 점들을 정리해봤습니다.",
      author: {
        name: "1년차노마드",
        badge: "베테랑"
      },
      createdAt: "2일 전",
      replies: 34,
      views: 678,
      likes: 56,
      tags: ["후기", "경험담", "1년차", "조언"],
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "question": return "❓";
      case "discussion": return "💬";
      case "meetup": return "👥";
      case "tip": return "💡";
      default: return "📝";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "question": return "bg-blue-100 text-blue-800";
      case "discussion": return "bg-purple-100 text-purple-800";
      case "meetup": return "bg-green-100 text-green-800";
      case "tip": return "bg-orange-100 text-orange-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "운영진": return "bg-red-500 text-white";
      case "베테랑": return "bg-purple-500 text-white";
      case "프로": return "bg-blue-500 text-white";
      case "신규": return "bg-green-500 text-white";
      default: return "bg-gray-500 text-white";
    }
  };

  const categories = [
    { label: "전체", value: "all", count: 156 },
    { label: "질문", value: "question", count: 45 },
    { label: "토론", value: "discussion", count: 67 },
    { label: "모임", value: "meetup", count: 23 },
    { label: "팁", value: "tip", count: 21 }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* 페이지 헤더 */}
        <section className="bg-gradient-to-b from-muted/50 to-background py-12">
          <div className="container mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                💬 커뮤니티
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                한국 전역의 노마드들과 소통하고 정보를 공유하는 공간
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="px-8">
                  <Plus className="h-5 w-5 mr-2" />
                  새 글 쓰기
                </Button>
                <Button variant="outline" size="lg" className="px-8">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  모임 만들기
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto max-w-7xl px-4 md:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* 사이드바 */}
            <div className="lg:col-span-1">
              <div className="space-y-6">
                {/* 검색 */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="게시글 검색..."
                    className="pl-10"
                  />
                </div>

                {/* 카테고리 */}
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4">카테고리</h3>
                    <div className="space-y-2">
                      {categories.map((category) => (
                        <button
                          key={category.value}
                          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors text-left"
                        >
                          <span className="font-medium">{category.label}</span>
                          <Badge variant="secondary" className="text-xs">
                            {category.count}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* 인기 태그 */}
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4">인기 태그</h3>
                    <div className="flex flex-wrap gap-2">
                      {["부산", "제주", "모임", "카페", "숙소", "초보", "팁", "후기"].map((tag) => (
                        <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* 메인 콘텐츠 */}
            <div className="lg:col-span-3">
              {/* 필터바 */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">총 {posts.length}개 게시글</span>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    필터
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">정렬:</span>
                  <Button variant="ghost" size="sm">최신순</Button>
                  <Button variant="ghost" size="sm">인기순</Button>
                </div>
              </div>

              {/* 게시글 목록 */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        {/* 타입 아이콘 */}
                        <div className={`rounded-full p-3 flex-shrink-0 ${getTypeColor(post.type)}`}>
                          <span className="text-lg">{getTypeIcon(post.type)}</span>
                        </div>

                        <div className="flex-1 min-w-0">
                          {/* 제목과 고정 핀 */}
                          <div className="flex items-start space-x-2 mb-2">
                            {post.isPinned && (
                              <Pin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                            )}
                            <h3 className="text-lg font-semibold line-clamp-1 hover:text-primary">
                              {post.title}
                            </h3>
                          </div>

                          {/* 내용 미리보기 */}
                          <p className="text-muted-foreground line-clamp-2 mb-3">
                            {post.content}
                          </p>

                          {/* 작성자 정보 */}
                          <div className="flex items-center space-x-3 mb-3">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={post.author.avatar} />
                              <AvatarFallback className="text-xs">
                                {post.author.name.substring(0, 1)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium">{post.author.name}</span>
                            {post.author.badge && (
                              <Badge className={`text-xs ${getBadgeColor(post.author.badge)}`}>
                                {post.author.badge}
                              </Badge>
                            )}
                            <span className="text-sm text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">{post.createdAt}</span>
                          </div>

                          {/* 태그들 */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {post.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>

                          {/* 통계 */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span className="flex items-center">
                                <MessageCircle className="h-4 w-4 mr-1" />
                                {post.replies}
                              </span>
                              <span className="flex items-center">
                                <Eye className="h-4 w-4 mr-1" />
                                {post.views}
                              </span>
                              <span className="flex items-center">
                                <Heart className="h-4 w-4 mr-1" />
                                {post.likes}
                              </span>
                            </div>
                            {post.city && (
                              <Badge variant="outline" className="text-xs">
                                📍 {post.city}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* 더보기 */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  더 많은 게시글 보기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}