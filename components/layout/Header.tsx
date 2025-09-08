import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/utils/supabase/server";
import { logout } from "@/app/login/actions";
import MobileMenuButton from "./MobileMenuButton";

export default async function Header() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card backdrop-blur supports-[backdrop-filter]:bg-card/95">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* 로고 및 브랜딩 */}
        <div className="flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🇰🇷</span>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary">KOREA NOMAD</span>
              <span className="hidden text-xs text-muted-foreground sm:block">
                한국 노마드 가이드
              </span>
            </div>
          </Link>
        </div>

        {/* 데스크톱 검색창 */}
        <div className="hidden flex-1 max-w-md mx-8 md:flex">
          <form action="/search" method="GET" className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              name="q"
              type="search"
              placeholder="어떤 도시를 찾고 계신가요?"
              className="pl-10 pr-4"
            />
          </form>
        </div>

        {/* 데스크톱 네비게이션 */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavLinks />
        </nav>

        {/* 로그인/회원가입 버튼 */}
        <div className="hidden md:flex items-center space-x-3 ml-8">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {user.email}
              </span>
              <form action={logout}>
                <Button variant="ghost" size="sm" type="submit">
                  로그아웃
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">로그인</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">회원가입</Link>
              </Button>
            </>
          )}
        </div>

        {/* 모바일 메뉴 버튼 */}
        <div className="md:hidden">
          <MobileMenuButton />
        </div>
      </div>

      {/* 모바일 검색창 */}
      <div className="border-t px-4 py-3 md:hidden">
        <form action="/search" method="GET" className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="q"
            type="search"
            placeholder="도시 검색..."
            className="pl-10 pr-4"
          />
        </form>
      </div>
    </header>
  );
}

function NavLinks() {
  const links = [
    { href: "/", label: "🏠 홈" },
    { href: "/cities", label: "🗺️ 도시탐색" },
    { href: "/ranking", label: "📊 랭킹" },
    { href: "/community", label: "💬 커뮤니티" },
    { href: "/reviews", label: "📝 리뷰" },
    { href: "/about", label: "ℹ️ 소개" },
  ];

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          {link.label}
        </Link>
      ))}
    </>
  );
}