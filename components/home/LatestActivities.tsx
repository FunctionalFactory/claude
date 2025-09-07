import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, MessageCircle, ChevronRight, Heart, Eye } from "lucide-react";

interface Review {
  id: string;
  user: {
    name: string;
    avatar?: string;
    badge?: string;
  };
  city: {
    name: string;
    region: string;
  };
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  likes: number;
  helpful: number;
}

interface CommunityPost {
  id: string;
  type: "question" | "discussion" | "meetup";
  title: string;
  content: string;
  author: string;
  createdAt: string;
  replies: number;
  views: number;
  tags: string[];
}

export default function LatestActivities() {
  // 모의 데이터
  const latestReviews: Review[] = [
    {
      id: "1",
      user: {
        name: "김노마드",
        avatar: "/avatars/user1.jpg",
        badge: "베테랑"
      },
      city: {
        name: "부산",
        region: "부산광역시"
      },
      rating: 5,
      title: "해운대에서의 완벽한 워케이션 후기",
      content: "바다를 보면서 일할 수 있는 코워킹 스페이스가 정말 많아요. 특히 해운대 근처의 카페들은 WiFi도 빠르고 분위기도 좋습니다...",
      createdAt: "2시간 전",
      likes: 12,
      helpful: 8
    },
    {
      id: "2",
      user: {
        name: "박디지털",
        badge: "신규"
      },
      city: {
        name: "제주시",
        region: "제주특별자치도"
      },
      rating: 4,
      title: "제주도 한달살기 솔직 후기",
      content: "생각보다 비용이 많이 들었지만, 그만큼 얻은 게 많았어요. 특히 아침에 한라산을 보면서 커피 마시는 기분은...",
      createdAt: "5시간 전",
      likes: 24,
      helpful: 15
    },
    {
      id: "3",
      user: {
        name: "이크리에이터",
        badge: "프로"
      },
      city: {
        name: "강릉",
        region: "강원도"
      },
      rating: 4,
      title: "강릉 카페 투어 및 워케이션 팁",
      content: "커피의 도시 강릉답게 정말 좋은 카페들이 많아요. 안목해변 근처 카페들은 뷰도 좋고 작업하기에도 완벽합니다...",
      createdAt: "1일 전",
      likes: 18,
      helpful: 22
    }
  ];

  const communityPosts: CommunityPost[] = [
    {
      id: "1",
      type: "question",
      title: "처음 노마드 생활 시작하는데 준비물 추천해주세요!",
      content: "다음 달부터 부산에서 한달살기를 시작하려고 하는데...",
      author: "노마드초보",
      createdAt: "30분 전",
      replies: 7,
      views: 156,
      tags: ["초보", "준비물", "부산"]
    },
    {
      id: "2",
      type: "meetup",
      title: "제주도 노마드 모임 (12/15) 참가자 모집",
      content: "이번 주말 제주시에서 노마드들과 함께 네트워킹 시간을 가져요!",
      author: "제주조직위",
      createdAt: "2시간 전",
      replies: 12,
      views: 234,
      tags: ["제주", "모임", "네트워킹"]
    },
    {
      id: "3",
      type: "discussion",
      title: "노마드하면서 가장 힘든 점과 해결방법 공유해요",
      content: "저는 외로움이 가장 힘들더라구요. 여러분은 어떤가요?",
      author: "솔직한노마드",
      createdAt: "4시간 전",
      replies: 23,
      views: 445,
      tags: ["고민", "솔루션", "경험담"]
    }
  ];

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case "question":
        return "❓";
      case "meetup":
        return "👥";
      case "discussion":
        return "💬";
      default:
        return "📝";
    }
  };

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case "question":
        return "bg-blue-100 text-blue-800";
      case "meetup":
        return "bg-green-100 text-green-800";
      case "discussion":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4 md:text-3xl">
            🔥 최신 활동
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            노마드 커뮤니티에서 일어나고 있는 최신 소식들을 확인해보세요
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 최신 리뷰 섹션 */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center">
                <Star className="h-5 w-5 text-yellow-500 mr-2" />
                최신 리뷰
              </h3>
              <Link href="/reviews">
                <Button variant="outline" size="sm">
                  모든 리뷰 <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {latestReviews.map((review) => (
                <Card key={review.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={review.user.avatar} />
                        <AvatarFallback>
                          {review.user.name.substring(0, 1)}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        {/* 유저 정보 */}
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium text-sm">{review.user.name}</span>
                          {review.user.badge && (
                            <Badge variant="secondary" className="text-xs">
                              {review.user.badge}
                            </Badge>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {review.createdAt}
                          </span>
                        </div>

                        {/* 도시 및 평점 */}
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-primary">
                            {review.city.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {review.city.region}
                          </span>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating
                                    ? "text-yellow-400 fill-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* 리뷰 제목 및 내용 */}
                        <h4 className="font-medium text-sm mb-2 line-clamp-1">
                          {review.title}
                        </h4>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {review.content}
                        </p>

                        {/* 좋아요/도움됨 */}
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            {review.likes}
                          </span>
                          <span className="flex items-center">
                            👍 도움됨 {review.helpful}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* 커뮤니티 활동 섹션 */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center">
                <MessageCircle className="h-5 w-5 text-blue-500 mr-2" />
                커뮤니티 활동
              </h3>
              <Link href="/community">
                <Button variant="outline" size="sm">
                  커뮤니티 <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {communityPosts.map((post) => (
                <Card key={post.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className={`rounded-full p-2 ${getPostTypeColor(post.type)}`}>
                        <span className="text-sm">{getPostTypeIcon(post.type)}</span>
                      </div>
                      
                      <div className="flex-1">
                        {/* 게시글 제목 */}
                        <h4 className="font-medium text-sm mb-2 line-clamp-2">
                          {post.title}
                        </h4>

                        {/* 작성자 및 시간 */}
                        <div className="flex items-center space-x-2 mb-2 text-xs text-muted-foreground">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.createdAt}</span>
                        </div>

                        {/* 태그들 */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>

                        {/* 댓글/조회수 */}
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <span className="flex items-center">
                            <MessageCircle className="h-3 w-3 mr-1" />
                            {post.replies}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-3 w-3 mr-1" />
                            {post.views}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* 하단 CTA */}
        <div className="mt-12 text-center">
          <div className="bg-white p-8 rounded-lg border">
            <h3 className="text-lg font-semibold mb-3">
              💪 노마드 커뮤니티에 참여해보세요!
            </h3>
            <p className="text-muted-foreground mb-6">
              경험을 공유하고, 질문하고, 새로운 인맥을 만나보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button>
                📝 리뷰 작성하기
              </Button>
              <Button variant="outline">
                💬 커뮤니티 참여하기
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}