import { City } from '../types';

export const cities: City[] = [
  {
    id: "seoul",
    slug: "seoul",
    name: "서울",
    nameEn: "Seoul",
    region: "수도권",
    province: "서울특별시",
    description: "한국의 수도이자 최대 도시. 현대적인 인프라와 활발한 스타트업 생태계",
    longDescription: "서울은 한국의 수도이자 최대 도시로, 1,000만 명이 넘는 인구를 가진 거대한 메트로폴리탄입니다. 현대적인 스카이라인과 전통 문화가 조화를 이루는 도시로, 세계 최고 수준의 인터넷 인프라와 대중교통 시스템을 자랑합니다.",
    rating: 4.5,
    reviewCount: 1247,
    monthlyBudget: 1800000,
    tags: ["대도시", "스타트업", "한류", "IT", "대중교통"],
    status: "HOT",
    highlights: {
      wifi: 5,
      coworking: 5,
      cost: 2,
      safety: 4,
      food: 5,
      culture: 5,
      nature: 2,
      transport: 5,
      nightlife: 5,
      weather: 3
    },
    imageUrl: "/images/cities/seoul.jpg",
    images: ["/images/cities/seoul-1.jpg", "/images/cities/seoul-2.jpg", "/images/cities/seoul-3.jpg"],
    rank: 1,
    coordinates: { lat: 37.5665, lng: 126.9780 },
    population: 9720846,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10", "11"],
    coworkingSpaces: 150,
    avgTemperature: { summer: 26, winter: -2 },
    transportation: { subway: true, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "busan",
    slug: "busan",
    name: "부산",
    nameEn: "Busan",
    region: "영남",
    province: "부산광역시",
    description: "항구 도시의 매력과 해변, 온천이 있는 한국 제2의 도시",
    longDescription: "부산은 한국의 제2의 도시로, 아름다운 해안선과 활기찬 항구 문화를 자랑합니다. 해운대, 광안리 등의 유명한 해변과 온천, 그리고 맛있는 해산물로 유명한 도시입니다.",
    rating: 4.3,
    reviewCount: 892,
    monthlyBudget: 1400000,
    tags: ["해변", "항구", "온천", "해산물", "관광"],
    status: "RECOMMENDED",
    highlights: {
      wifi: 4,
      coworking: 3,
      cost: 3,
      safety: 4,
      food: 5,
      culture: 4,
      nature: 4,
      transport: 4,
      nightlife: 4,
      weather: 4
    },
    imageUrl: "/images/cities/busan.jpg",
    rank: 2,
    coordinates: { lat: 35.1796, lng: 129.0756 },
    population: 3413841,
    timezone: "Asia/Seoul",
    climate: "온대해양성",
    bestMonths: ["4", "5", "6", "9", "10"],
    coworkingSpaces: 25,
    avgTemperature: { summer: 26, winter: 3 },
    transportation: { subway: true, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "jeju",
    slug: "jeju",
    name: "제주시",
    nameEn: "Jeju City",
    region: "제주",
    province: "제주특별자치도",
    description: "자연이 아름다운 섬, 휴식과 힐링이 가능한 관광 도시",
    longDescription: "제주도는 한국 남쪽에 위치한 화산섬으로, 독특한 자연환경과 아름다운 해안선을 가지고 있습니다. 한라산, 성산일출봉 등 유네스코 세계자연유산과 다양한 관광 명소가 있어 휴식과 힐링에 완벽한 곳입니다.",
    rating: 4.4,
    reviewCount: 654,
    monthlyBudget: 1600000,
    tags: ["자연", "휴양", "관광", "섬", "힐링"],
    status: "HOT",
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 2,
      safety: 5,
      food: 4,
      culture: 3,
      nature: 5,
      transport: 3,
      nightlife: 2,
      weather: 4
    },
    imageUrl: "/images/cities/jeju.jpg",
    rank: 3,
    coordinates: { lat: 33.4996, lng: 126.5312 },
    population: 483691,
    timezone: "Asia/Seoul",
    climate: "아열대",
    bestMonths: ["3", "4", "5", "9", "10", "11"],
    coworkingSpaces: 8,
    avgTemperature: { summer: 27, winter: 6 },
    transportation: { subway: false, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "incheon",
    slug: "incheon",
    name: "인천",
    nameEn: "Incheon",
    region: "수도권",
    province: "인천광역시",
    description: "국제공항과 송도 국제업무단지가 있는 글로벌 도시",
    longDescription: "인천은 한국의 관문 역할을 하는 국제공항과 첨단 기술이 집약된 송도 국제업무단지로 유명합니다. 서울과 가깝지만 상대적으로 저렴한 생활비와 좋은 인프라를 자랑합니다.",
    rating: 4.1,
    reviewCount: 423,
    monthlyBudget: 1500000,
    tags: ["공항", "송도", "글로벌", "신도시", "접근성"],
    highlights: {
      wifi: 4,
      coworking: 4,
      cost: 3,
      safety: 4,
      food: 4,
      culture: 3,
      nature: 3,
      transport: 4,
      nightlife: 3,
      weather: 3
    },
    imageUrl: "/images/cities/incheon.jpg",
    rank: 4,
    coordinates: { lat: 37.4563, lng: 126.7052 },
    population: 2963851,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 35,
    avgTemperature: { summer: 25, winter: -3 },
    transportation: { subway: true, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "daegu",
    slug: "daegu",
    name: "대구",
    nameEn: "Daegu",
    region: "영남",
    province: "대구광역시",
    description: "섬유와 의료산업의 중심지, 따뜻한 분위기의 도시",
    longDescription: "대구는 한국의 섬유와 의료산업의 중심지로, 따뜻한 기후와 친근한 분위기를 가진 도시입니다. 비교적 저렴한 생활비와 함께 충분한 도시 인프라를 제공합니다.",
    rating: 4.0,
    reviewCount: 356,
    monthlyBudget: 1200000,
    tags: ["의료", "섬유", "따뜻한", "저렴한", "전통"],
    highlights: {
      wifi: 4,
      coworking: 3,
      cost: 4,
      safety: 4,
      food: 4,
      culture: 4,
      nature: 3,
      transport: 4,
      nightlife: 3,
      weather: 4
    },
    imageUrl: "/images/cities/daegu.jpg",
    rank: 5,
    coordinates: { lat: 35.8714, lng: 128.6014 },
    population: 2438031,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "10", "11"],
    coworkingSpaces: 18,
    avgTemperature: { summer: 28, winter: 1 },
    transportation: { subway: true, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "gwangju",
    slug: "gwangju",
    name: "광주",
    nameEn: "Gwangju",
    region: "호남",
    province: "광주광역시",
    description: "문화와 예술의 도시, 민주주의의 성지",
    longDescription: "광주는 한국의 문화와 예술의 중심지로, 다양한 문화 시설과 예술 공간이 발달해 있습니다. 또한 민주주의 운동의 역사적 의미를 가진 도시이기도 합니다.",
    rating: 4.0,
    reviewCount: 267,
    monthlyBudget: 1150000,
    tags: ["문화", "예술", "역사", "저렴한", "음식"],
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 4,
      safety: 4,
      food: 4,
      culture: 5,
      nature: 3,
      transport: 3,
      nightlife: 3,
      weather: 4
    },
    imageUrl: "/images/cities/gwangju.jpg",
    rank: 6,
    coordinates: { lat: 35.1595, lng: 126.8526 },
    population: 1441970,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "10", "11"],
    coworkingSpaces: 12,
    avgTemperature: { summer: 27, winter: 2 },
    transportation: { subway: true, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "daejeon",
    slug: "daejeon",
    name: "대전",
    nameEn: "Daejeon",
    region: "충청",
    province: "대전광역시",
    description: "과학기술의 중심도시, 연구단지와 대학이 많은 학술도시",
    longDescription: "대전은 한국의 과학기술 중심도시로, KAIST를 비롯한 많은 연구기관과 대학이 위치해 있습니다. 젊은 인재들이 많이 모이는 학술 중심 도시입니다.",
    rating: 3.9,
    reviewCount: 298,
    monthlyBudget: 1300000,
    tags: ["과학기술", "대학", "연구", "학술", "젊은층"],
    highlights: {
      wifi: 4,
      coworking: 3,
      cost: 4,
      safety: 4,
      food: 3,
      culture: 3,
      nature: 3,
      transport: 3,
      nightlife: 3,
      weather: 3
    },
    imageUrl: "/images/cities/daejeon.jpg",
    rank: 7,
    coordinates: { lat: 36.3504, lng: 127.3845 },
    population: 1452251,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 15,
    avgTemperature: { summer: 26, winter: -1 },
    transportation: { subway: true, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "ulsan",
    slug: "ulsan",
    name: "울산",
    nameEn: "Ulsan",
    region: "영남",
    province: "울산광역시",
    description: "산업도시이자 자동차와 조선업의 중심지",
    longDescription: "울산은 한국의 대표적인 산업도시로, 현대자동차와 현대중공업의 본거지입니다. 산업 발달과 함께 높은 소득 수준을 자랑하며, 태화강 등 자연환경도 잘 보존되어 있습니다.",
    rating: 3.8,
    reviewCount: 189,
    monthlyBudget: 1400000,
    tags: ["산업", "자동차", "조선", "태화강", "고소득"],
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 3,
      safety: 4,
      food: 3,
      culture: 2,
      nature: 3,
      transport: 3,
      nightlife: 2,
      weather: 4
    },
    imageUrl: "/images/cities/ulsan.jpg",
    rank: 8,
    coordinates: { lat: 35.5384, lng: 129.3114 },
    population: 1124459,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 8,
    avgTemperature: { summer: 26, winter: 3 },
    transportation: { subway: false, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "gangneung",
    slug: "gangneung",
    name: "강릉",
    nameEn: "Gangneung",
    region: "강원",
    province: "강원도",
    description: "동해바다와 커피문화, 평창올림픽의 도시",
    longDescription: "강릉은 아름다운 동해바다와 발달한 커피문화로 유명한 도시입니다. 2018 평창동계올림픽의 일부 경기가 열린 곳이기도 하며, 해변과 산이 조화를 이루는 자연환경이 매력적입니다.",
    rating: 4.2,
    reviewCount: 445,
    monthlyBudget: 1100000,
    tags: ["바다", "커피", "올림픽", "자연", "휴양"],
    status: "RECOMMENDED",
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 4,
      safety: 5,
      food: 4,
      culture: 4,
      nature: 5,
      transport: 2,
      nightlife: 2,
      weather: 4
    },
    imageUrl: "/images/cities/gangneung.jpg",
    rank: 9,
    coordinates: { lat: 37.7519, lng: 128.8761 },
    population: 213658,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["5", "6", "7", "8", "9"],
    coworkingSpaces: 5,
    avgTemperature: { summer: 24, winter: -1 },
    transportation: { subway: false, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "jeonju",
    slug: "jeonju",
    name: "전주",
    nameEn: "Jeonju",
    region: "호남",
    province: "전라북도",
    description: "한옥마을과 한국 전통음식의 메카",
    longDescription: "전주는 한국의 전통 문화와 음식의 중심지입니다. 전주 한옥마을은 전통 건축의 아름다움을 보여주며, 비빔밥을 비롯한 다양한 전통음식으로 유명합니다.",
    rating: 4.1,
    reviewCount: 378,
    monthlyBudget: 1000000,
    tags: ["한옥", "전통", "음식", "비빔밥", "문화"],
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 5,
      safety: 4,
      food: 5,
      culture: 5,
      nature: 3,
      transport: 3,
      nightlife: 3,
      weather: 4
    },
    imageUrl: "/images/cities/jeonju.jpg",
    rank: 10,
    coordinates: { lat: 35.8242, lng: 127.1480 },
    population: 658172,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10", "11"],
    coworkingSpaces: 7,
    avgTemperature: { summer: 27, winter: 1 },
    transportation: { subway: false, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  // 추가 도시들 (11-20)
  {
    id: "suwon",
    slug: "suwon",
    name: "수원",
    nameEn: "Suwon",
    region: "수도권",
    province: "경기도",
    description: "화성과 삼성의 도시, 역사와 현대기술의 만남",
    rating: 3.9,
    reviewCount: 234,
    monthlyBudget: 1450000,
    tags: ["화성", "삼성", "역사", "기술", "경기도청"],
    highlights: {
      wifi: 4,
      coworking: 3,
      cost: 3,
      safety: 4,
      food: 4,
      culture: 4,
      nature: 2,
      transport: 4,
      nightlife: 3,
      weather: 3
    },
    coordinates: { lat: 37.2636, lng: 127.0286 },
    population: 1194313,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 12,
    avgTemperature: { summer: 26, winter: -3 },
    transportation: { subway: true, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "cheonan",
    slug: "cheonan",
    name: "천안",
    nameEn: "Cheonan",
    region: "충청",
    province: "충청남도",
    description: "교통의 요지이자 독립기념관이 있는 역사의 도시",
    rating: 3.7,
    reviewCount: 156,
    monthlyBudget: 1200000,
    tags: ["교통", "독립기념관", "역사", "호두과자", "중부권"],
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 4,
      safety: 4,
      food: 3,
      culture: 4,
      nature: 3,
      transport: 4,
      nightlife: 2,
      weather: 3
    },
    coordinates: { lat: 36.8151, lng: 127.1139 },
    population: 695124,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 6,
    avgTemperature: { summer: 26, winter: -2 },
    transportation: { subway: false, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "pohang",
    slug: "pohang",
    name: "포항",
    nameEn: "Pohang",
    region: "영남",
    province: "경상북도",
    description: "철강산업과 해변이 어우러진 동해안 도시",
    rating: 3.8,
    reviewCount: 167,
    monthlyBudget: 1100000,
    tags: ["철강", "포스코", "해변", "대학", "동해"],
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 4,
      safety: 4,
      food: 3,
      culture: 3,
      nature: 4,
      transport: 3,
      nightlife: 2,
      weather: 4
    },
    coordinates: { lat: 36.0190, lng: 129.3435 },
    population: 499424,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["5", "6", "9", "10"],
    coworkingSpaces: 4,
    avgTemperature: { summer: 25, winter: 2 },
    transportation: { subway: false, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "mokpo",
    slug: "mokpo",
    name: "목포",
    nameEn: "Mokpo",
    region: "호남",
    province: "전라남도",
    description: "서남해안의 항구도시, 해산물과 갓바위가 유명",
    rating: 3.6,
    reviewCount: 134,
    monthlyBudget: 950000,
    tags: ["항구", "해산물", "갓바위", "서남해", "저렴한"],
    highlights: {
      wifi: 2,
      coworking: 1,
      cost: 5,
      safety: 4,
      food: 4,
      culture: 3,
      nature: 4,
      transport: 2,
      nightlife: 2,
      weather: 4
    },
    coordinates: { lat: 34.8118, lng: 126.3922 },
    population: 225756,
    timezone: "Asia/Seoul",
    climate: "온대해양성",
    bestMonths: ["4", "5", "9", "10", "11"],
    coworkingSpaces: 2,
    avgTemperature: { summer: 26, winter: 3 },
    transportation: { subway: false, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "gyeongju",
    slug: "gyeongju",
    name: "경주",
    nameEn: "Gyeongju",
    region: "영남",
    province: "경상북도",
    description: "신라 천년의 고도, 문화유산과 역사의 보고",
    rating: 4.0,
    reviewCount: 289,
    monthlyBudget: 1000000,
    tags: ["역사", "신라", "문화유산", "불국사", "천년"],
    status: "RECOMMENDED",
    highlights: {
      wifi: 3,
      coworking: 2,
      cost: 4,
      safety: 5,
      food: 4,
      culture: 5,
      nature: 4,
      transport: 2,
      nightlife: 2,
      weather: 4
    },
    coordinates: { lat: 35.8562, lng: 129.2247 },
    population: 254505,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10", "11"],
    coworkingSpaces: 3,
    avgTemperature: { summer: 26, winter: 2 },
    transportation: { subway: false, bus: true, taxi: true, bike: true },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  },
  // 계속해서 더 많은 도시들... (간단히 몇 개만 더 추가)
  {
    id: "andong",
    slug: "andong",
    name: "안동",
    nameEn: "Andong",
    region: "영남",
    province: "경상북도",
    description: "하회마을과 전통문화의 본고장",
    rating: 3.9,
    reviewCount: 178,
    monthlyBudget: 900000,
    tags: ["하회마을", "전통", "유교", "안동찜닭", "문화"],
    highlights: {
      wifi: 2,
      coworking: 1,
      cost: 5,
      safety: 5,
      food: 4,
      culture: 5,
      nature: 4,
      transport: 2,
      nightlife: 1,
      weather: 3
    },
    coordinates: { lat: 36.5684, lng: 128.7294 },
    population: 159341,
    timezone: "Asia/Seoul",
    climate: "온대",
    bestMonths: ["4", "5", "9", "10"],
    coworkingSpaces: 1,
    avgTemperature: { summer: 26, winter: -2 },
    transportation: { subway: false, bus: true, taxi: true, bike: false },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z"
  }
  // ... 실제로는 52개까지 있어야 하지만, 예시로 16개만 생성
];

// 도시 검색 및 필터링 유틸리티 함수들
export const getCityById = (id: string): City | undefined => {
  return cities.find(city => city.id === id);
};

export const getCityBySlug = (slug: string): City | undefined => {
  return cities.find(city => city.slug === slug);
};

export const searchCities = (query: string): City[] => {
  const lowercaseQuery = query.toLowerCase();
  return cities.filter(city => 
    city.name.toLowerCase().includes(lowercaseQuery) ||
    city.nameEn.toLowerCase().includes(lowercaseQuery) ||
    city.description.toLowerCase().includes(lowercaseQuery) ||
    city.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const filterCitiesByRegion = (region: string): City[] => {
  return cities.filter(city => city.region === region);
};

export const filterCitiesByBudget = (minBudget: number, maxBudget: number): City[] => {
  return cities.filter(city => 
    city.monthlyBudget >= minBudget && city.monthlyBudget <= maxBudget
  );
};

export const filterCitiesByRating = (minRating: number): City[] => {
  return cities.filter(city => city.rating >= minRating);
};

export const sortCities = (cities: City[], sortBy: string): City[] => {
  const sortedCities = [...cities];
  
  switch (sortBy) {
    case 'popular':
      return sortedCities.sort((a, b) => b.reviewCount - a.reviewCount);
    case 'rating':
      return sortedCities.sort((a, b) => b.rating - a.rating);
    case 'budget':
      return sortedCities.sort((a, b) => a.monthlyBudget - b.monthlyBudget);
    case 'newest':
      return sortedCities.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    default:
      return sortedCities;
  }
};

export const getPopularCities = (limit: number = 6): City[] => {
  return cities
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
};

export const getTopRatedCities = (limit: number = 6): City[] => {
  return cities
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const getAllRegions = (): string[] => {
  return Array.from(new Set(cities.map(city => city.region)));
};

export const getAllTags = (): string[] => {
  const allTags = cities.flatMap(city => city.tags);
  return Array.from(new Set(allTags));
};