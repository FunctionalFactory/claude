import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, ChevronRight } from "lucide-react";
import { cities } from "@/lib/data/cities";

export default function CategoryRecommendations() {
  // 카테고리별 추천 도시 선택
  const beachCities = cities.filter(city => city.tags.includes("바다") || city.tags.includes("해변")).slice(0, 2);
  const budgetCities = cities.filter(city => city.monthlyBudget < 1200000).slice(0, 2);
  const cultureCities = cities.filter(city => city.tags.includes("문화") || city.tags.includes("전통")).slice(0, 2);

  const categories = [
    {
      title: "바다 근처",
      description: "해변과 바다를 즐기며 일할 수 있는 도시",
      cities: beachCities,
      color: "bg-blue-50",
      linkColor: "text-blue-600",
      badgeColor: "bg-blue-100 text-blue-800"
    },
    {
      title: "저렴한 생활비",
      description: "합리적인 예산으로 생활할 수 있는 도시",
      cities: budgetCities,
      color: "bg-green-50", 
      linkColor: "text-green-600",
      badgeColor: "bg-green-100 text-green-800"
    },
    {
      title: "문화 & 전통",
      description: "한국의 전통문화를 체험할 수 있는 도시",
      cities: cultureCities,
      color: "bg-purple-50",
      linkColor: "text-purple-600", 
      badgeColor: "bg-purple-100 text-purple-800"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">카테고리별 추천</h2>
          <p className="text-muted-foreground">
            취향에 맞는 도시를 카테고리별로 찾아보세요
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={category.title} className={`p-6 rounded-lg ${category.color}`}>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {category.description}
                </p>
                <Link href={`/cities?category=${category.title}`}>
                  <Button variant="outline" size="sm" className={category.linkColor}>
                    전체 보기
                    <ChevronRight className="h-3 w-3 ml-1" />
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {category.cities.map((city) => (
                  <Link key={city.id} href={`/cities/${city.slug}`}>
                    <Card className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium">{city.name}</h4>
                          <Badge className={category.badgeColor}>
                            #{city.rank || "NEW"}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center mb-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3 mr-1" />
                          {city.region}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                            <span className="text-sm font-medium">{city.rating}</span>
                            <span className="text-sm text-muted-foreground ml-1">
                              ({city.reviewCount})
                            </span>
                          </div>
                          <div className="text-sm font-medium">
                            월 {(city.monthlyBudget / 10000).toFixed(0)}만원
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}