import { Review } from '../types';
import { cities } from './cities';
import { users } from './users';

const reviewTitles = [
  "서울에서의 3개월 노마드 생활 솔직 후기",
  "부산 해운대에서 일하며 살아보니",
  "제주도 한달살기, 생각보다 비싸네요",
  "강릉 커피거리에서의 워케이션 경험",
  "전주 한옥마을 근처에서 2개월 살기",
  "인천 송도에서 스타트업 일하기",
  "대구는 정말 살기 좋은 도시였어요",
  "광주에서의 문화생활과 노마드 라이프",
  "대전 대학가에서의 젊은 에너지 만끽",
  "울산 현대자동차 근처에서 일하기",
  "경주에서의 역사와 함께하는 노마드",
  "안동 하회마을 근처 전통 체험기",
  "포항 해변가에서의 여유로운 생활",
  "목포 해산물과 함께한 맛있는 한달",
  "천안 교통의 편리함을 만끽했어요",
  "수원 화성 근처에서의 역사 체험"
];

const positiveComments = [
  "와이파이 속도가 정말 빨라서 화상회의도 문제없었어요",
  "카페 문화가 발달해서 노마드하기 정말 좋았습니다",
  "대중교통이 편리해서 이동이 수월했어요",
  "현지인들이 친절해서 적응하기 쉬웠습니다",
  "맛집이 정말 많아서 식사하는 재미가 있었어요",
  "안전해서 밤늦게 다녀도 걱정없었습니다",
  "물가가 합리적이어서 부담스럽지 않았어요",
  "문화시설이 많아서 여가시간이 풍성했습니다",
  "자연환경이 아름다워서 스트레스가 풀렸어요",
  "코워킹 스페이스가 잘 갖춰져 있었습니다"
];

const negativeComments = [
  "생활비가 예상보다 많이 들었어요",
  "교통비가 은근히 부담스러웠습니다",
  "숙소 구하기가 생각보다 어려웠어요",
  "겨울철 난방비가 많이 나왔습니다",
  "주차 공간 찾기가 힘들었어요",
  "일부 카페는 노트북 사용이 제한적이었습니다",
  "언어 장벽이 가끔 있었어요",
  "주말엔 너무 관광객이 많았습니다",
  "대중교통 막차시간이 아쉬웠어요",
  "날씨가 예상보다 춥거나 더웠습니다"
];

const stayDurations = ["1개월 미만", "1-3개월", "3-6개월", "6개월 이상"];

const generateReviews = (): Review[] => {
  const reviews: Review[] = [];
  
  for (let i = 0; i < 100; i++) { // 실제로는 12,483개지만 예시로 100개만
    const city = cities[Math.floor(Math.random() * cities.length)];
    const user = users[Math.floor(Math.random() * users.length)];
    const rating = Math.floor(Math.random() * 5) + 1;
    const visitDate = new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28));
    const createdDate = new Date(visitDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
    
    const baseHousing = city.monthlyBudget * 0.4 + (Math.random() - 0.5) * city.monthlyBudget * 0.2;
    const baseFood = city.monthlyBudget * 0.3 + (Math.random() - 0.5) * city.monthlyBudget * 0.1;
    const baseTransport = city.monthlyBudget * 0.1 + (Math.random() - 0.5) * city.monthlyBudget * 0.05;
    const baseEntertainment = city.monthlyBudget * 0.2 + (Math.random() - 0.5) * city.monthlyBudget * 0.1;
    
    const housing = Math.round(baseHousing);
    const food = Math.round(baseFood);
    const transport = Math.round(baseTransport);
    const entertainment = Math.round(baseEntertainment);
    const total = housing + food + transport + entertainment;
    
    const prosCount = Math.floor(Math.random() * 4) + 2;
    const consCount = Math.floor(Math.random() * 3) + 1;
    
    const shuffledPositives = [...positiveComments].sort(() => 0.5 - Math.random());
    const shuffledNegatives = [...negativeComments].sort(() => 0.5 - Math.random());
    
    const pros = shuffledPositives.slice(0, prosCount);
    const cons = shuffledNegatives.slice(0, consCount);
    
    const title = reviewTitles[Math.floor(Math.random() * reviewTitles.length)];
    
    const content = `${city.name}에서 ${stayDurations[Math.floor(Math.random() * stayDurations.length)]} 동안 노마드 생활을 했습니다. 
    
전반적으로 ${rating >= 4 ? '매우 만족스러운' : rating >= 3 ? '만족스러운' : rating >= 2 ? '보통의' : '아쉬운'} 경험이었습니다. 

${pros.slice(0, 2).join(' ')} 하지만 ${cons[0]}

특히 ${city.name}의 ${city.tags[0]} 분위기가 인상적이었고, ${city.highlights.wifi >= 4 ? 'WiFi 환경이 우수해서' : 'WiFi는 아쉬웠지만'} 전체적으로는 ${rating >= 3 ? '추천할 만한' : '다시 고려해볼'} 도시입니다.`;

    reviews.push({
      id: `review_${i + 1}`,
      cityId: city.id,
      city,
      userId: user.id,
      user,
      rating,
      title: title.replace("서울", city.name),
      content,
      pros,
      cons,
      stayDuration: stayDurations[Math.floor(Math.random() * stayDurations.length)],
      budget: {
        housing,
        food,
        transport,
        entertainment,
        total
      },
      visitDate: visitDate.toISOString().split('T')[0],
      tags: city.tags.slice(0, Math.floor(Math.random() * 3) + 2),
      images: Math.random() > 0.7 ? [
        `/images/reviews/review_${i + 1}_1.jpg`,
        `/images/reviews/review_${i + 1}_2.jpg`
      ] : undefined,
      likes: Math.floor(Math.random() * 50),
      helpfulCount: Math.floor(Math.random() * 30),
      isVerified: user.isVerified && Math.random() > 0.3,
      createdAt: createdDate.toISOString(),
      updatedAt: createdDate.toISOString()
    });
  }
  
  return reviews.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
};

export const reviews = generateReviews();

// 리뷰 검색 및 필터링 유틸리티 함수들
export const getReviewById = (id: string): Review | undefined => {
  return reviews.find(review => review.id === id);
};

export const getReviewsByCity = (cityId: string): Review[] => {
  return reviews.filter(review => review.cityId === cityId);
};

export const getReviewsByUser = (userId: string): Review[] => {
  return reviews.filter(review => review.userId === userId);
};

export const getReviewsByRating = (minRating: number): Review[] => {
  return reviews.filter(review => review.rating >= minRating);
};

export const searchReviews = (query: string): Review[] => {
  const lowercaseQuery = query.toLowerCase();
  return reviews.filter(review => 
    review.title.toLowerCase().includes(lowercaseQuery) ||
    review.content.toLowerCase().includes(lowercaseQuery) ||
    review.city?.name.toLowerCase().includes(lowercaseQuery) ||
    review.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const getTopReviews = (limit: number = 10): Review[] => {
  return reviews
    .sort((a, b) => (b.likes + b.helpfulCount) - (a.likes + a.helpfulCount))
    .slice(0, limit);
};

export const getRecentReviews = (limit: number = 10): Review[] => {
  return reviews
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

export const getVerifiedReviews = (): Review[] => {
  return reviews.filter(review => review.isVerified);
};

export const getReviewStats = () => {
  const totalReviews = reviews.length;
  const verifiedReviews = reviews.filter(r => r.isVerified).length;
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews;
  const totalLikes = reviews.reduce((sum, r) => sum + r.likes, 0);
  const avgBudget = reviews.reduce((sum, r) => sum + r.budget.total, 0) / totalReviews;
  
  const ratingDistribution = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };
  
  return {
    totalReviews,
    verifiedReviews,
    avgRating: Math.round(avgRating * 10) / 10,
    totalLikes,
    avgBudget: Math.round(avgBudget),
    ratingDistribution
  };
};