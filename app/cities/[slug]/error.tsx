'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// Header와 Footer는 서버 컴포넌트이므로 클라이언트 에러 페이지에서 제거
import { AlertTriangle, Home, RefreshCw, ChevronLeft } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function CityDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // 에러를 로깅 서비스로 전송
    console.error('City detail page error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background">
      {/* 에러 페이지는 독립적으로 작동하도록 Header 제거 */}
      <div className="w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center px-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl">Korea Nomad</span>
          </Link>
        </div>
      </div>
      
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-gray-900">
                도시 정보를 불러올 수 없습니다
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="text-muted-foreground">
                <p className="mb-2">
                  요청하신 도시 정보를 찾을 수 없거나 일시적인 오류가 발생했습니다.
                </p>
                <p className="text-sm">
                  문제가 계속 발생하면 고객 지원팀에 문의해 주세요.
                </p>
              </div>

              {/* 에러 세부사항 (개발 환경에서만 표시) */}
              {process.env.NODE_ENV === 'development' && (
                <details className="text-left">
                  <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
                    기술적 세부사항 보기
                  </summary>
                  <div className="mt-2 p-3 bg-gray-50 rounded text-sm font-mono text-red-600">
                    <p><strong>Error:</strong> {error.message}</p>
                    {error.digest && <p><strong>Digest:</strong> {error.digest}</p>}
                  </div>
                </details>
              )}

              {/* 액션 버튼들 */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={reset} className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  다시 시도
                </Button>
                
                <Link href="/cities">
                  <Button variant="outline" className="w-full flex items-center gap-2">
                    <ChevronLeft className="h-4 w-4" />
                    도시 목록으로
                  </Button>
                </Link>
                
                <Link href="/">
                  <Button variant="ghost" className="w-full flex items-center gap-2">
                    <Home className="h-4 w-4" />
                    홈으로
                  </Button>
                </Link>
              </div>

              {/* 추천 도시들 (선택사항) */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  추천 도시
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['seoul', 'busan', 'jeju', 'incheon'].map((citySlug) => (
                    <Link key={citySlug} href={`/cities/${citySlug}`}>
                      <Button variant="outline" size="sm" className="text-xs">
                        {citySlug === 'seoul' ? '서울' : 
                         citySlug === 'busan' ? '부산' :
                         citySlug === 'jeju' ? '제주' : '인천'}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* 에러 페이지는 독립적으로 작동하도록 Footer도 간단하게 구현 */}
      <footer className="border-t bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex items-center justify-center h-16 px-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Korea Nomad. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}