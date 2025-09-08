import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Users, MapPin, Star, Heart, Zap, Shield, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "서비스 소개 - Korea Nomad가 제공하는 가치",
  description: "Korea Nomad는 한국의 모든 도시에서 노마드 라이프를 꿈꾸는 분들을 위한 종합 정보 플랫폼입니다. 실제 경험자들의 리뷰와 데이터를 바탕으로 최적의 도시를 찾아보세요.",
  keywords: ["Korea Nomad", "서비스 소개", "노마드", "미션", "비전", "팀", "플랫폼"],
};

export default function AboutPage() {
  const features = [
    {
      icon: MapPin,
      title: "52개 도시 정보",
      description: "한국 전역의 노마드 친화적인 도시들의 상세한 정보를 제공합니다.",
      color: "text-blue-500"
    },
    {
      icon: Star,
      title: "실제 리뷰 기반",
      description: "12,483개의 실제 노마드 경험담을 바탕으로 신뢰할 수 있는 정보를 제공합니다.",
      color: "text-yellow-500"
    },
    {
      icon: Users,
      title: "활성 커뮤니티",
      description: "2,847명의 노마드들과 소통하고 정보를 공유할 수 있습니다.",
      color: "text-green-500"
    },
    {
      icon: Zap,
      title: "실시간 업데이트",
      description: "도시별 랭킹과 정보가 실시간으로 업데이트되어 최신 트렌드를 파악할 수 있습니다.",
      color: "text-purple-500"
    },
    {
      icon: Shield,
      title: "검증된 정보",
      description: "모든 리뷰와 정보는 엄격한 검증 과정을 거쳐 신뢰성을 보장합니다.",
      color: "text-red-500"
    },
    {
      icon: Globe,
      title: "종합 분석",
      description: "생활비, 인프라, 안전성 등 다각도 분석으로 객관적인 도시 평가를 제공합니다.",
      color: "text-indigo-500"
    }
  ];

  const team = [
    {
      name: "김노마드",
      role: "Founder & CEO",
      description: "3년간 한국 전역을 돌며 노마드 생활을 경험한 후 Korea Nomad를 창립했습니다.",
      experience: "전) Google Korea, 서울대 컴퓨터공학과"
    },
    {
      name: "박데이터",
      role: "Head of Data",
      description: "도시별 생활비, 인프라 데이터를 체계적으로 분석하고 관리합니다.",
      experience: "전) 카카오 데이터분석, 연세대 통계학과"
    },
    {
      name: "이커뮤니티",
      role: "Community Manager",
      description: "노마드 커뮤니티 운영과 사용자 경험 개선을 담당합니다.",
      experience: "전) 네이버 커뮤니티, 고려대 경영학과"
    }
  ];

  const milestones = [
    { year: "2024.01", event: "Korea Nomad 서비스 런칭", description: "첫 10개 도시 정보 제공 시작" },
    { year: "2024.03", event: "사용자 1,000명 돌파", description: "초기 노마드 커뮤니티 형성" },
    { year: "2024.06", event: "도시 정보 30개 확대", description: "전국 주요 도시 정보 대폭 확장" },
    { year: "2024.09", event: "리뷰 10,000개 돌파", description: "신뢰성 있는 데이터베이스 구축" },
    { year: "2024.12", event: "AI 추천 시스템 도입", description: "개인 맞춤형 도시 추천 서비스 시작" },
    { year: "2025.01", event: "52개 전체 도시 완성", description: "한국 모든 노마드 도시 정보 제공" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* 히어로 섹션 */}
        <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="text-center">
              <div className="text-4xl mb-6">🇰🇷</div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Korea Nomad
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                한국의 모든 도시에서 노마드 라이프를 꿈꾸는 분들을 위한 
                <br className="hidden sm:inline" />
                종합 정보 플랫폼입니다
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                <Button size="lg" className="px-8">
                  서비스 시작하기
                </Button>
                <Button variant="outline" size="lg" className="px-8">
                  커뮤니티 참여하기
                </Button>
              </div>

              {/* 핵심 수치 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">52</div>
                  <div className="text-sm text-muted-foreground">등록 도시</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">12,483</div>
                  <div className="text-sm text-muted-foreground">리뷰 수</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">2,847</div>
                  <div className="text-sm text-muted-foreground">활성 사용자</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.2★</div>
                  <div className="text-sm text-muted-foreground">평균 만족도</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 미션 & 비전 */}
        <section className="py-16 bg-card">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="p-8">
                <div className="text-center">
                  <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-2xl font-bold mb-4">미션</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    한국 어디서든 자유롭게 일하고 생활할 수 있도록, 
                    노마드들에게 필요한 모든 정보를 제공하여 
                    더 나은 선택을 할 수 있도록 돕습니다.
                  </p>
                </div>
              </Card>
              
              <Card className="p-8">
                <div className="text-center">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-2xl font-bold mb-4">비전</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    디지털 노마드 라이프스타일이 한국 사회의 
                    새로운 표준이 되도록, 지역과 노마드를 연결하는 
                    최고의 플랫폼이 되겠습니다.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 핵심 기능 */}
        <section className="py-16">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">핵심 기능</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                실제 노마드들의 경험을 바탕으로 한 신뢰할 수 있는 정보를 제공합니다
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <feature.icon className={`h-10 w-10 mx-auto mb-4 ${feature.color}`} />
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 팀 소개 */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto max-w-6xl px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">팀 소개</h2>
              <p className="text-muted-foreground text-lg">
                다양한 노마드 경험을 가진 팀이 Korea Nomad를 만들어갑니다
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                      {member.name.substring(0, 1)}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <Badge variant="secondary" className="mb-3">
                      {member.role}
                    </Badge>
                    <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                      {member.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {member.experience}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 연혁 */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">서비스 연혁</h2>
              <p className="text-muted-foreground text-lg">
                Korea Nomad가 걸어온 발자취를 소개합니다
              </p>
            </div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {milestone.year.split('.')[1]}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                        {milestone.year}
                      </span>
                      <h3 className="text-lg font-semibold">{milestone.event}</h3>
                    </div>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA 섹션 */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">
                지금 바로 시작해보세요
              </h2>
              <p className="text-lg mb-8 opacity-90">
                12,483개의 리뷰와 2,847명의 노마드들이 기다리고 있습니다
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" variant="secondary" className="px-8">
                  도시 탐색하기
                </Button>
                <Button size="lg" variant="outline" className="px-8 border-white text-white hover:bg-white hover:text-primary">
                  커뮤니티 가입하기
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}