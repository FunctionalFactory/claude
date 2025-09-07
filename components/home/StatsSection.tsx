import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

interface StatItem {
  icon: string;
  value: string;
  label: string;
  trend?: string;
  trendUp?: boolean;
}

export default function StatsSection() {
  const stats: StatItem[] = [
    {
      icon: "🏙️",
      value: "52",
      label: "등록 도시",
      trend: "+3",
      trendUp: true,
    },
    {
      icon: "📝",
      value: "12,483",
      label: "총 리뷰 수",
      trend: "+1,240",
      trendUp: true,
    },
    {
      icon: "⭐",
      value: "4.2/5",
      label: "평균 만족도",
      trend: "+0.3",
      trendUp: true,
    },
    {
      icon: "👥",
      value: "1,847",
      label: "활성 노마드",
      trend: "+123",
      trendUp: true,
    },
    {
      icon: "🚀",
      value: "+23%",
      label: "이번달 증가",
      trend: "전월 대비",
      trendUp: true,
    },
  ];

  return (
    <section className="py-16 bg-white border-t">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold mb-3 md:text-3xl">
            📊 2,847명의 노마드가 평가한 실시간 데이터
          </h2>
          <p className="text-muted-foreground">
            전국 도시들의 생생한 정보를 실시간으로 확인하세요
          </p>
        </div>

        {/* 통계 그리드 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                {/* 아이콘 */}
                <div className="text-3xl mb-3 md:text-4xl">
                  {stat.icon}
                </div>

                {/* 수치 */}
                <div className="text-2xl font-bold text-primary mb-1 md:text-3xl">
                  {stat.value}
                </div>

                {/* 라벨 */}
                <div className="text-sm text-muted-foreground mb-2 font-medium">
                  {stat.label}
                </div>

                {/* 트렌드 */}
                {stat.trend && (
                  <div className={`flex items-center justify-center text-xs ${
                    stat.trendUp ? "text-green-600" : "text-red-600"
                  }`}>
                    <TrendingUp className={`h-3 w-3 mr-1 ${
                      stat.trendUp ? "" : "rotate-180"
                    }`} />
                    {stat.trend}
                  </div>
                )}

                {/* 호버 효과 */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 추가 정보 */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            💡 데이터는 매시간 업데이트됩니다 • 마지막 업데이트: 방금 전
          </p>
        </div>

        {/* 실시간 알림 배지 */}
        <div className="fixed bottom-4 right-4 z-40 hidden md:block">
          <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-pulse">
            🔴 실시간 업데이트 중
          </div>
        </div>
      </div>
    </section>
  );
}