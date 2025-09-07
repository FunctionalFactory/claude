import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, Twitter, Instagram, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    서비스: [
      { name: "도시 탐색", href: "/cities" },
      { name: "랭킹", href: "/ranking" },
      { name: "커뮤니티", href: "/community" },
      { name: "리뷰", href: "/reviews" },
    ],
    정보: [
      { name: "서비스 소개", href: "/about" },
      { name: "도시 등록", href: "/submit-city" },
      { name: "파트너십", href: "/partnership" },
      { name: "채용", href: "/careers" },
    ],
    지원: [
      { name: "고객센터", href: "/support" },
      { name: "FAQ", href: "/faq" },
      { name: "가이드", href: "/guide" },
      { name: "문의하기", href: "/contact" },
    ],
    법적사항: [
      { name: "이용약관", href: "/terms" },
      { name: "개인정보처리방침", href: "/privacy" },
      { name: "쿠키정책", href: "/cookies" },
      { name: "사업자정보", href: "/business-info" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* 메인 푸터 */}
      <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* 브랜드 섹션 */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🇰🇷</span>
              <div>
                <div className="text-xl font-bold text-white">KOREA NOMAD</div>
                <div className="text-sm text-gray-400">한국 노마드 가이드</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              대한민국 어디에서든 노마드 라이프를 시작하세요.<br />
              2,847명의 노마드가 평가한 실시간 데이터로<br />
              당신에게 완벽한 도시를 찾아보세요.
            </p>
            
            {/* 소셜 미디어 */}
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* 링크 섹션들 */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 뉴스레터 구독 */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold text-white mb-3">
              📧 뉴스레터 구독
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              새로운 도시 정보와 노마드 팁을 받아보세요
            </p>
            <div className="flex space-x-2">
              <Input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button>구독</Button>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 저작권 */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto max-w-7xl px-4 py-6 md:px-6">
          <div className="flex flex-col items-center justify-between text-sm text-gray-400 md:flex-row">
            <div className="flex items-center space-x-1 mb-4 md:mb-0">
              <span>© {currentYear} Korea Nomad. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500" />
              <span>for Korean Digital Nomads</span>
            </div>
          </div>
        </div>
      </div>

      {/* 실시간 통계 미니 배너 */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl px-4 py-3 md:px-6">
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <span className="animate-pulse">🟢</span>
              <span>실시간 활성 사용자: <strong>247명</strong></span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <span>📍</span>
              <span>최근 등록: <strong>강릉</strong></span>
            </div>
            <div className="hidden lg:flex items-center space-x-2">
              <span>⭐</span>
              <span>오늘의 베스트: <strong>부산 (4.8★)</strong></span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}