// 기본 공통 타입들
export type Status = "HOT" | "NEW" | "RECOMMENDED";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  badge?: string;
  level: number;
  joinedDate: string;
  reviewCount: number;
  likeCount: number;
  bio?: string;
  location?: string;
  website?: string;
  isVerified: boolean;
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
  slug: string;
  name: string;
  nameEn: string;
  region: string;
  province: string;
  description: string;
  longDescription?: string;
  rating: number;
  reviewCount: number;
  monthlyBudget: number;
  tags: string[];
  status?: Status;
  highlights: CityHighlights;
  imageUrl?: string;
  images?: string[];
  rank?: number;
  coordinates?: {
    lat: number;
    lng: number;
  };
  population?: number;
  timezone: string;
  climate: string;
  bestMonths: string[];
  coworkingSpaces: number;
  avgTemperature: {
    summer: number;
    winter: number;
  };
  transportation: {
    subway: boolean;
    bus: boolean;
    taxi: boolean;
    bike: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

// 리뷰 관련 타입들
export interface Review {
  id: string;
  cityId: string;
  city?: City;
  userId: string;
  user: User;
  rating: number;
  title: string;
  content: string;
  pros: string[];
  cons: string[];
  stayDuration: string; // "1개월 미만", "1-3개월", "3-6개월", "6개월 이상"
  budget: {
    housing: number;
    food: number;
    transport: number;
    entertainment: number;
    total: number;
  };
  visitDate: string;
  tags: string[];
  images?: string[];
  likes: number;
  helpfulCount: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// 커뮤니티 관련 타입들
export interface CommunityPost {
  id: string;
  type: "question" | "discussion" | "meetup" | "tip";
  title: string;
  content: string;
  authorId: string;
  author: User;
  cityId?: string;
  city?: City;
  tags: string[];
  images?: string[];
  likes: number;
  views: number;
  replyCount: number;
  isSticky: boolean;
  isClosed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PostReply {
  id: string;
  postId: string;
  authorId: string;
  author: User;
  content: string;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

// 검색 및 필터 관련 타입들
export interface SearchParams {
  query?: string;
  region?: string;
  minBudget?: number;
  maxBudget?: number;
  minRating?: number;
  tags?: string[];
  sortBy?: "popular" | "rating" | "budget" | "newest";
  page?: number;
  limit?: number;
}

export interface SearchFilter {
  regions: string[];
  budgetRange: [number, number];
  ratingRange: [number, number];
  tags: string[];
  sortBy: string;
}

export interface SearchResult<T = unknown> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  filters: SearchFilter;
}

// 상호작용 관련 타입들
export interface UserLike {
  id: string;
  userId: string;
  targetType: "city" | "review" | "post" | "reply";
  targetId: string;
  createdAt: string;
}

export interface UserBookmark {
  id: string;
  userId: string;
  cityId: string;
  createdAt: string;
}

export interface UserPreference {
  userId: string;
  favoriteRegions: string[];
  budgetRange: [number, number];
  preferredTags: string[];
  sortPreference: string;
}

// API 응답 타입들
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// 알림 관련 타입들
export interface Notification {
  id: string;
  userId: string;
  type: "review_like" | "post_reply" | "event_reminder" | "city_update" | "system";
  title: string;
  message: string;
  data?: unknown; // 추가 데이터 (링크, ID 등)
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

export type ReviewForm = Omit<Review, "id" | "userId" | "user" | "likes" | "helpfulCount" | "isVerified" | "createdAt" | "updatedAt">;

export type PostForm = Omit<CommunityPost, "id" | "authorId" | "author" | "likes" | "views" | "replyCount" | "isSticky" | "isClosed" | "createdAt" | "updatedAt">;

// 라우팅 관련 타입들
export interface PageProps {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}