import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CityCard, { CityData } from "@/components/shared/CityCard";
import { ChevronRight, ArrowRight } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  cities: CityData[];
  color: string;
}

export default function CategoryRecommendations() {
  // 모의 데이터 - 실제 앱에서는 API에서 가져올 데이터
  const categories: Category[] = [
    {
      id: "it-developer",
      name: "IT/개발자",
      icon: "💻",
      description: "빠른 인터넷과 IT 인프라가 잘 갖춰진 도시",
      color: "from-blue-50 to-indigo-50",
      cities: [
        {
          id: "pangyo",
          name: "판교",
          region: "경기도 성남시",
          rating: 4.7,
          reviewCount: 523,
          monthlyBudget: 1800000,
          tags: ["IT허브", "스타트업", "교통편리"],
          description: "한국의 실리콘밸리",
          highlights: { wifi: 5, coworking: 5, cost: 2, safety: 5 }
        },
        {
          id: "gangnam",
          name: "강남",
          region: "서울특별시",
          rating: 4.5,
          reviewCount: 892,
          monthlyBudget: 2200000,
          tags: ["IT", "네트워킹", "편의시설"],
          description: "IT 기업과 스타트업의 중심지",
          highlights: { wifi: 5, coworking: 5, cost: 1, safety: 5 }
        },
        {
          id: "daejeon",
          name: "대전",
          region: "대전광역시",
          rating: 4.4,
          reviewCount: 341,
          monthlyBudget: 1300000,
          tags: ["연구단지", "대학가", "저렴"],
          description: "과학기술의 중심 도시",
          highlights: { wifi: 5, coworking: 4, cost: 4, safety: 5 }
        }
      ]
    },
    {
      id: "healing-travel",
      name: "힐링/여행",
      icon: "🌿",
      description: "자연과 함께 여유로운 워케이션을 즐길 수 있는 도시",
      color: "from-green-50 to-emerald-50",
      cities: [
        {
          id: "jeju-seogwipo",
          name: "서귀포",
          region: "제주특별자치도",
          rating: 4.8,
          reviewCount: 712,
          monthlyBudget: 1500000,
          tags: ["자연", "바다", "힐링"],
          description: "제주도의 남쪽 휴양 도시",
          highlights: { wifi: 4, coworking: 3, cost: 3, safety: 5 }
        },
        {
          id: "gapyeong",
          name: "가평",
          region: "경기도",
          rating: 4.3,
          reviewCount: 234,
          monthlyBudget: 1200000,
          tags: ["산", "호수", "펜션"],
          description: "서울 근교의 자연 휴양지",
          highlights: { wifi: 3, coworking: 2, cost: 4, safety: 5 }
        },
        {
          id: "sokcho",
          name: "속초",
          region: "강원도",
          rating: 4.2,
          reviewCount: 445,
          monthlyBudget: 1100000,
          tags: ["바다", "산", "온천"],
          description: "바다와 산이 만나는 관광 도시",
          highlights: { wifi: 4, coworking: 2, cost: 4, safety: 4 }
        }
      ]
    },
    {
      id: "university",
      name: "대학가",
      icon: "🎓",
      description: "젊은 에너지와 저렴한 물가의 대학가 지역",
      color: "from-yellow-50 to-orange-50",
      cities: [
        {
          id: "hongdae",
          name: "홍대",
          region: "서울특별시",
          rating: 4.6,
          reviewCount: 1156,
          monthlyBudget: 1600000,
          tags: ["대학가", "문화", "카페"],
          description: "젊은 문화와 창작의 중심지",
          highlights: { wifi: 5, coworking: 4, cost: 3, safety: 4 }
        },
        {
          id: "chuncheon",
          name: "춘천",
          region: "강원도",
          rating: 4.1,
          reviewCount: 287,
          monthlyBudget: 900000,
          tags: ["대학가", "저렴", "자연"],
          description: "호수와 함께하는 대학 도시",
          highlights: { wifi: 4, coworking: 3, cost: 5, safety: 5 }
        }
      ]
    },
    {
      id: "budget",
      name: "저예산",
      icon: "💰",
      description: "합리적인 가격으로 노마드 생활을 시작할 수 있는 도시",
      color: "from-purple-50 to-pink-50",
      cities: [
        {
          id: "andong",
          name: "안동",
          region: "경상북도",
          rating: 4.0,
          reviewCount: 189,
          monthlyBudget: 800000,
          tags: ["저렴", "한옥", "전통"],
          description: "한국 전통문화의 보고",
          highlights: { wifi: 3, coworking: 2, cost: 5, safety: 5 }
        },
        {
          id: "mokpo",
          name: "목포",
          region: "전라남도",
          rating: 3.9,
          reviewCount: 156,
          monthlyBudget: 750000,
          tags: ["저렴", "항구", "맛집"],
          description: "서남해안의 항구 도시",
          highlights: { wifi: 3, coworking: 2, cost: 5, safety: 4 }
        }
      ]
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-4 md:text-3xl">
            🎯 카테고리별 추천 도시
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            당신의 워크 스타일과 관심사에 맞는 완벽한 도시를 찾아보세요
          </p>
        </div>

        {/* 카테고리 그리드 */}
        <div className="space-y-12">
          {categories.map((category, index) => (
            <div key={category.id} className="relative">
              {/* 카테고리 헤더 */}
              <div className={`bg-gradient-to-r ${category.color} p-6 rounded-t-lg`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl">{category.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {category.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <Link href={`/categories/${category.id}`}>
                    <Button variant="outline" size="sm" className="hidden md:flex">
                      더보기 <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* 도시 카드들 */}
              <div className="bg-gray-50 p-6 rounded-b-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {category.cities.map((city) => (
                    <CityCard
                      key={city.id}
                      city={city}
                      size="sm"
                      className="h-full"
                    />
                  ))}
                  
                  {/* 빈 슬롯이 있는 경우 "더보기" 카드 표시 */}
                  {category.cities.length < 3 && (
                    <Link href={`/categories/${category.id}`}>
                      <Card className="h-48 flex items-center justify-center cursor-pointer hover:shadow-lg transition-shadow border-dashed border-2">
                        <CardContent className="text-center">
                          <ArrowRight className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                          <p className="text-sm font-medium text-muted-foreground">
                            더 많은<br />{category.name} 도시 보기
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  )}
                </div>

                {/* 모바일용 더보기 버튼 */}
                <div className="mt-4 md:hidden">
                  <Link href={`/categories/${category.id}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      {category.name} 카테고리 더보기
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 추가 카테고리 미리보기 */}
        <div className="mt-16">
          <h3 className="text-lg font-semibold mb-6 text-center">
            🔍 다른 카테고리도 둘러보세요
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "해변", icon: "🏖️", count: 12 },
              { name: "산악", icon: "🏔️", count: 8 },
              { name: "문화/예술", icon: "🎨", count: 15 },
              { name: "교통편리", icon: "🚄", count: 23 }
            ].map((cat, index) => (
              <Link key={index} href={`/categories/${cat.name.toLowerCase()}`}>
                <Card className="cursor-pointer hover:shadow-md transition-shadow text-center p-4">
                  <CardContent className="p-0">
                    <div className="text-2xl mb-2">{cat.icon}</div>
                    <h4 className="font-medium text-sm">{cat.name}</h4>
                    <p className="text-xs text-muted-foreground">{cat.count}개 도시</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}