import { User } from '../types';

// 한국 이름 리스트
const koreanNames = [
  "김민수", "이수진", "박지혜", "정한솔", "최영우", "장미영", "홍길동", "윤서연",
  "강태현", "오지은", "신동욱", "문예린", "배준호", "서하늘", "황보람", "노성훈",
  "임다은", "송민아", "전상우", "권혜진", "류재원", "안소영", "조민기", "한지영",
  "구본욱", "남다희", "양승호", "곽수빈", "심재욱", "원미정", "고은지", "유준서",
  "성민호", "도혜영", "마태진", "라유진", "변호진", "사지윤", "아민석", "자영희",
  "차준영", "카민주", "타성우", "파지연", "하준호", "허다영", "현우진", "황수연"
];

const locations = [
  "서울", "부산", "인천", "대구", "대전", "광주", "울산", "세종",
  "경기도", "강원도", "충청북도", "충청남도", "전라북도", "전라남도", 
  "경상북도", "경상남도", "제주도", "해외"
];

const bios = [
  "디지털 노마드 4년차, 원격근무 전문가입니다.",
  "프리랜서 개발자로 한국 각지를 여행하며 일하고 있어요.",
  "마케팅 회사를 운영하며 전국을 다니는 노마드입니다.",
  "영어 강사로 온라인 수업을 진행하며 여행을 즐겨요.",
  "1인 창업가로 카페에서 일하는 것을 좋아합니다.",
  "IT 컨설턴트로 다양한 도시에서 프로젝트를 진행해요.",
  "온라인 쇼핑몰을 운영하며 자유로운 삶을 살고 있습니다.",
  "콘텐츠 크리에이터로 여행 vlog를 만들어요.",
  "웹디자이너로 원격근무하며 새로운 도시를 탐험해요.",
  "데이터 분석가로 재택근무 중인 노마드입니다.",
  "번역가로 언제 어디서나 일할 수 있어요.",
  "블로거이자 SNS 인플루언서입니다.",
  "온라인 교육 콘텐츠를 제작하는 에듀테크 창업자예요.",
  "UX/UI 디자이너로 스타트업과 프로젝트를 진행해요.",
  "투자 자문업을 하며 전국을 다니고 있습니다."
];

const generateUsers = (): User[] => {
  const users: User[] = [];
  
  for (let i = 0; i < 50; i++) { // 실제로는 1847개지만 예시로 50개만
    const name = koreanNames[Math.floor(Math.random() * koreanNames.length)];
    const joinDate = new Date(2020 + Math.floor(Math.random() * 4), 
                              Math.floor(Math.random() * 12), 
                              Math.floor(Math.random() * 28));
    const reviewCount = Math.floor(Math.random() * 50) + 1;
    const likeCount = Math.floor(Math.random() * 200) + reviewCount * 2;
    const level = Math.min(Math.floor(reviewCount / 5) + 1, 10);
    
    users.push({
      id: `user_${i + 1}`,
      name,
      email: `${name.replace(/\s/g, '').toLowerCase()}@email.com`,
      avatar: Math.random() > 0.3 ? `/images/avatars/avatar_${(i % 20) + 1}.jpg` : undefined,
      badge: level >= 8 ? "베테랑" : level >= 5 ? "중급자" : level >= 3 ? "활동가" : "신입",
      level,
      joinedDate: joinDate.toISOString().split('T')[0],
      reviewCount,
      likeCount,
      bio: Math.random() > 0.4 ? bios[Math.floor(Math.random() * bios.length)] : undefined,
      location: Math.random() > 0.3 ? locations[Math.floor(Math.random() * locations.length)] : undefined,
      website: Math.random() > 0.8 ? `https://${name.replace(/\s/g, '').toLowerCase()}.blog.com` : undefined,
      isVerified: Math.random() > 0.7,
      createdAt: joinDate.toISOString(),
      updatedAt: new Date().toISOString()
    });
  }
  
  return users;
};

export const users = generateUsers();

// 사용자 검색 및 유틸리티 함수들
export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};

export const getUsersByLevel = (level: number): User[] => {
  return users.filter(user => user.level === level);
};

export const getTopReviewers = (limit: number = 10): User[] => {
  return users
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
};

export const getVerifiedUsers = (): User[] => {
  return users.filter(user => user.isVerified);
};

export const searchUsers = (query: string): User[] => {
  const lowercaseQuery = query.toLowerCase();
  return users.filter(user => 
    user.name.toLowerCase().includes(lowercaseQuery) ||
    user.bio?.toLowerCase().includes(lowercaseQuery) ||
    user.location?.toLowerCase().includes(lowercaseQuery)
  );
};

export const getUserStats = () => {
  const totalUsers = users.length;
  const verifiedUsers = users.filter(u => u.isVerified).length;
  const avgLevel = users.reduce((sum, u) => sum + u.level, 0) / totalUsers;
  const totalReviews = users.reduce((sum, u) => sum + u.reviewCount, 0);
  const totalLikes = users.reduce((sum, u) => sum + u.likeCount, 0);
  
  return {
    totalUsers,
    verifiedUsers,
    avgLevel: Math.round(avgLevel * 10) / 10,
    totalReviews,
    totalLikes
  };
};