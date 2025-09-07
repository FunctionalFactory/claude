import Link from "next/link";
import { Button } from "@/components/ui/button";
import CityCard, { CityData } from "@/components/shared/CityCard";
import { ChevronRight } from "lucide-react";

export default function PopularCities() {
  // 모적 데이터 - 실제 앱에서는 API에서 가져올 데이터
  const topCities: CityData[] = [
    {
      id: "busan",
      name: "부산",
      region: "부산광역시",
      rating: 4.8,
      reviewCount: 1247,
      monthlyBudget: 1200000,
      tags: ["해변", "맛집", "교통편리"],
      status: "HOT",
      description: "바다와 함께하는 노마드 라이프의 최적지",
      highlights: {
        wifi: 5,
        coworking: 4,
        cost: 4,
        safety: 5
      },
      rank: 1
    },
    {
      id: "jeju",
      name: "제주시",
      region: "제주특별자치도",
      rating: 4.6,
      reviewCount: 892,
      monthlyBudget: 1400000,
      tags: ["자연", "힐링", "카페"],
      status: "HOT",
      description: "아름다운 자연 속에서의 평온한 워케이션",
      highlights: {
        wifi: 4,
        coworking: 3,
        cost: 3,
        safety: 5
      },
      rank: 2
    },
    {
      id: "gangneung",
      name: "강릉",
      region: "강원도",
      rating: 4.5,
      reviewCount: 634,
      monthlyBudget: 1000000,
      tags: ["바다", "저렴", "카페"],
      status: "RECOMMENDED",
      description: "커피와 바다가 어우러진 감성 도시",
      highlights: {
        wifi: 4,
        coworking: 3,
        cost: 5,
        safety: 4
      },
      rank: 3
    },
    {
      id: "jeonju",
      name: "전주",
      region: "전라북도",
      rating: 4.4,
      reviewCount: 521,
      monthlyBudget: 900000,
      tags: ["한옥", "문화", "맛집"],
      status: "NEW",
      description: "전통과 현대가 조화로운 문화 도시",
      highlights: {
        wifi: 4,
        coworking: 4,
        cost: 5,
        safety: 4
      },
      rank: 4
    },
    {
      id: "daegu",
      name: "대구",
      region: "대구광역시",
      rating: 4.3,
      reviewCount: 789,
      monthlyBudget: 1100000,
      tags: ["교통", "IT", "대학가"],
      description: "젊은 에너지와 IT 인프라가 잘 갖춰진 도시",
      highlights: {
        wifi: 5,
        coworking: 4,
        cost: 4,
        safety: 4
      },
      rank: 5
    },
    {
      id: "gyeongju",
      name: "경주",
      region: "경상북도",
      rating: 4.2,
      reviewCount: 412,
      monthlyBudget: 950000,
      tags: ["역사", "힐링", "저렴"],
      description: "천년 고도의 역사적 매력이 가득한 도시",
      highlights: {
        wifi: 3,
        coworking: 2,
        cost: 5,
        safety: 5
      },
      rank: 6
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* 섹션 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-2 md:text-3xl">
              🏆 인기 도시 TOP 6
            </h2>
            <p className="text-muted-foreground">
              노마드들이 가장 많이 선택한 도시들을 만나보세요
            </p>
          </div>
          
          <Link href="/ranking">
            <Button variant="outline" className="hidden md:flex items-center">
              전체 랭킹 보기
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* 도시 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topCities.map((city, index) => (
            <div key={city.id} className="relative">
              {/* 1위는 특별 강조 */}
              {index === 0 && (
                <div className="absolute -top-3 -left-3 z-10">
                  <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold flex items-center shadow-lg">
                    👑 1위
                  </div>
                </div>
              )}
              
              <CityCard
                city={city}
                showRank={true}
                size="lg"
                className="h-full min-h-[400px]"
              />
            </div>
          ))}
        </div>

        {/* 모바일용 전체 랭킹 버튼 */}
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/ranking">
            <Button className="w-full max-w-xs">
              전체 랭킹 보기
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* 추가 정보 */}
        <div className="mt-12 bg-white p-6 rounded-lg border">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">랭킹은 어떻게 결정되나요? 🤔</h3>
            <p className="text-sm text-muted-foreground mb-4">
              사용자 리뷰, 생활비, 인프라, 안전도 등 10개 항목을 종합하여 매주 업데이트됩니다
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <span>📊 사용자 평점</span>
              <span>💰 생활비</span>
              <span>📶 인터넷 품질</span>
              <span>🏢 코워킹 공간</span>
              <span>🚌 교통편</span>
              <span>🛡️ 안전도</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}