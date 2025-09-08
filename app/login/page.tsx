import Link from "next/link";
import { Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { login } from "./actions";

export default function LoginPage() {

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md space-y-8">
          {/* 헤더 섹션 */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground">
              🇰🇷 로그인
            </h1>
            <p className="mt-2 text-muted-foreground">
              Korea Nomad에서 당신만의 노마드 여정을 시작하세요
            </p>
          </div>

          <Card className="w-full p-6">
            <div className="space-y-2 text-center mb-6">
              <h2 className="text-2xl font-semibold text-foreground">
                계정에 로그인
              </h2>
              <p className="text-sm text-muted-foreground">
                이메일과 비밀번호를 입력해주세요
              </p>
            </div>
            
            <div className="space-y-4">
              <form action={login} className="space-y-4">
                {/* 이메일 입력 */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">이메일</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* 비밀번호 입력 */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="text-sm font-medium text-foreground">비밀번호</label>
                    <Link
                      href="/forgot-password"
                      className="text-sm text-primary hover:underline"
                    >
                      비밀번호를 잊으셨나요?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="비밀번호를 입력하세요"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                {/* 로그인 버튼 */}
                <Button type="submit" className="w-full" size="lg">
                  로그인
                </Button>
              </form>

              {/* 구분선 */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    또는
                  </span>
                </div>
              </div>

              {/* 소셜 로그인 */}
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google로 로그인
                </Button>
                
                <Button variant="outline" className="w-full bg-[#FEE500] hover:bg-[#FEE500]/90 text-black border-[#FEE500]">
                  <span className="mr-2 text-lg">💬</span>
                  카카오로 로그인
                </Button>
              </div>
            </div>
          </Card>

          {/* 회원가입 링크 */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              아직 계정이 없으신가요?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                회원가입
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}