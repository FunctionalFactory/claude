import { Skeleton } from "@/components/ui/skeleton";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function CityDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* 히어로 섹션 스켈레톤 */}
        <div className="relative h-96 bg-gradient-to-br from-gray-300 to-gray-400 animate-pulse">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className="text-white max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <Skeleton className="h-8 w-24 bg-white/20" />
                <Skeleton className="h-8 w-16 bg-white/20" />
              </div>
              
              <Skeleton className="h-12 w-64 bg-white/20 mb-2" />
              <Skeleton className="h-6 w-48 bg-white/20 mb-4" />
              <Skeleton className="h-5 w-96 bg-white/20 mb-6" />
              
              <div className="flex items-center gap-6 mb-6">
                <Skeleton className="h-6 w-32 bg-white/20" />
                <Skeleton className="h-6 w-24 bg-white/20" />
                <Skeleton className="h-6 w-20 bg-white/20" />
              </div>

              <div className="flex gap-2 mb-6">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-6 w-16 bg-white/20" />
                ))}
              </div>
              
              <div className="flex gap-4">
                <Skeleton className="h-12 w-24 bg-white/20" />
                <Skeleton className="h-12 w-28 bg-white/20" />
              </div>
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠 스켈레톤 */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* 왼쪽 컬럼 */}
            <div className="lg:col-span-2 space-y-8">
              {/* 도시 소개 */}
              <div className="space-y-4">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>

              {/* 핵심 지표 */}
              <div className="space-y-4">
                <Skeleton className="h-6 w-32" />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="text-center space-y-2">
                      <Skeleton className="h-8 w-8 mx-auto" />
                      <Skeleton className="h-4 w-16 mx-auto" />
                      <Skeleton className="h-4 w-20 mx-auto" />
                    </div>
                  ))}
                </div>
              </div>

              {/* 예산 분석 */}
              <div className="space-y-4">
                <Skeleton className="h-6 w-28" />
                <Skeleton className="h-8 w-32" />
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-2 w-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 오른쪽 사이드바 */}
            <div className="space-y-6">
              <div className="space-y-3">
                <Skeleton className="h-6 w-20" />
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-4 w-full" />
                ))}
              </div>
              
              <div className="space-y-3">
                <Skeleton className="h-6 w-16" />
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-6 w-full" />
                  ))}
                </div>
              </div>
              
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}