// 기본 공통 타입들
export type Status = "HOT" | "NEW" | "RECOMMENDED";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  badge?: string;
  createdAt: string;
  updatedAt: string;
}

// 도시 관련 타입들
export interface CityHighlights {
  wifi: number; // 1-5
  coworking: number; // 1-5
  cost: number; // 1-5
  safety: number; // 1-5
  food: number; // 1-5
  culture: number; // 1-5
  nature: number; // 1-5
  transport: number; // 1-5
  nightlife: number; // 1-5
  weather: number; // 1-5
}

export interface City {
  id: string;
  name: string;
  region: string;
  description: string;
  rating: number;
  reviewCount: number;
  monthlyBudget: number;
  tags: string[];
  status?: Status;
  highlights: CityHighlights;
  imageUrl?: string;
  rank?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
  population?: number;
  timezone: string;
  climate: string;
  createdAt: string;
  updatedAt: string;
}

// 리뷰 관련 타입들
export interface Review {
  id: string;
  userId: string;
  user: User;
  cityId: string;
  city: Pick<City, "id" | "name" | "region">;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  monthsStayed: number;
  budgetSpent: number;
  highlights: Partial<CityHighlights>;
  images?: string[];
  likes: number;
  helpfulCount: number;
  isVerified: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ReviewSummary {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    [key: number]: number; // rating -> count
  };
  topPros: string[];
  topCons: string[];
  averageBudget: number;
  averageStay: number;
}

// 커뮤니티 관련 타입들
export type PostType = "question" | "discussion" | "meetup" | "tip" | "review";

export interface CommunityPost {
  id: string;
  type: PostType;
  title: string;
  content: string;
  authorId: string;
  author: User;
  cityId?: string;
  city?: Pick<City, "id" | "name" | "region">;
  tags: string[];
  likes: number;
  views: number;
  replyCount: number;
  isSticky: boolean;
  isClosed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Reply {
  id: string;
  postId: string;
  authorId: string;
  author: User;
  content: string;
  likes: number;
  isAccepted: boolean; // 질문글의 경우 채택 여부
  createdAt: string;
  updatedAt: string;
}

// 검색 관련 타입들
export interface SearchFilter {
  priceRange?: [number, number];
  rating?: number;
  tags?: string[];
  regions?: string[];
  highlights?: Partial<CityHighlights>;
  sortBy?: "rating" | "price" | "popularity" | "recent";
  sortOrder?: "asc" | "desc";
}

export interface SearchResult {
  cities: City[];
  total: number;
  page: number;
  limit: number;
  filters: SearchFilter;
}

// API 응답 타입들
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// 통계 관련 타입들
export interface SiteStats {
  totalCities: number;
  totalReviews: number;
  totalUsers: number;
  averageRating: number;
  monthlyGrowth: number;
  activeUsers: number;
}

export interface CityStats {
  cityId: string;
  totalReviews: number;
  averageRating: number;
  averageBudget: number;
  averageStay: number;
  popularTags: Array<{
    tag: string;
    count: number;
  }>;
  monthlyVisitors: number;
  seasonalData: Array<{
    month: number;
    visitors: number;
    averageBudget: number;
  }>;
}

// 카테고리 관련 타입들
export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  cityCount: number;
  popularCities: City[];
}

// 이벤트/모임 관련 타입들
export interface Event {
  id: string;
  title: string;
  description: string;
  type: "meetup" | "workshop" | "networking" | "coworking";
  cityId: string;
  city: Pick<City, "id" | "name" | "region">;
  organizerId: string;
  organizer: User;
  startDate: string;
  endDate?: string;
  location: {
    name: string;
    address: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  maxParticipants?: number;
  currentParticipants: number;
  price: number;
  isOnline: boolean;
  tags: string[];
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  createdAt: string;
  updatedAt: string;
}

// 알림 관련 타입들
export interface Notification {
  id: string;
  userId: string;
  type: "review_like" | "post_reply" | "event_reminder" | "city_update" | "system";
  title: string;
  message: string;
  data?: any; // 추가 데이터 (링크, ID 등)
  isRead: boolean;
  createdAt: string;
}

// 폼 관련 타입들
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  type: "general" | "business" | "support" | "bug_report";
}

export interface ReviewForm extends Omit<Review, "id" | "userId" | "user" | "likes" | "helpfulCount" | "isVerified" | "createdAt" | "updatedAt"> {}

export interface PostForm extends Omit<CommunityPost, "id" | "authorId" | "author" | "likes" | "views" | "replyCount" | "isSticky" | "isClosed" | "createdAt" | "updatedAt"> {}

// 라우팅 관련 타입들
export interface PageProps {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export interface LayoutProps {
  children: React.ReactNode;
  params: { [key: string]: string };
}