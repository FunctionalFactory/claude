interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// 홈페이지용 구조화 데이터
export function HomePageJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Korea Nomad",
    description: "대한민국 어디에서든 노마드 라이프를 시작하세요. 2,847명의 노마드가 평가한 실시간 데이터로 당신에게 완벽한 도시를 찾아보세요.",
    url: "https://koreanomad.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://koreanomad.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    publisher: {
      "@type": "Organization",
      name: "Korea Nomad",
      description: "한국 디지털 노마드 커뮤니티 플랫폼",
      url: "https://koreanomad.com",
      logo: {
        "@type": "ImageObject",
        url: "https://koreanomad.com/logo.png"
      },
      sameAs: [
        "https://twitter.com/koreanomad",
        "https://instagram.com/koreanomad",
        "https://github.com/koreanomad"
      ]
    },
    mainEntity: {
      "@type": "ItemList",
      name: "한국 노마드 추천 도시",
      description: "노마드들이 평가한 한국의 인기 도시들",
      numberOfItems: 6,
      itemListElement: [
        {
          "@type": "Place",
          name: "부산",
          description: "바다와 함께하는 노마드 라이프의 최적지",
          geo: {
            "@type": "GeoCoordinates",
            latitude: 35.1796,
            longitude: 129.0756
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: 4.8,
            reviewCount: 1247,
            bestRating: 5,
            worstRating: 1
          }
        },
        {
          "@type": "Place",
          name: "제주시",
          description: "아름다운 자연 속에서의 평온한 워케이션",
          geo: {
            "@type": "GeoCoordinates", 
            latitude: 33.4996,
            longitude: 126.5312
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: 4.6,
            reviewCount: 892,
            bestRating: 5,
            worstRating: 1
          }
        },
        {
          "@type": "Place",
          name: "강릉",
          description: "커피와 바다가 어우러진 감성 도시",
          geo: {
            "@type": "GeoCoordinates",
            latitude: 37.7519,
            longitude: 128.8761
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: 4.5,
            reviewCount: 634,
            bestRating: 5,
            worstRating: 1
          }
        }
      ]
    }
  };

  return <JsonLd data={structuredData} />;
}

// FAQ 구조화 데이터
export function FaqJsonLd() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "한국에서 노마드 생활을 시작하려면 어떻게 해야 하나요?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Korea Nomad에서 원하는 도시를 찾아보고, 해당 도시의 리뷰와 평점을 확인하세요. 생활비, 인터넷 품질, 코워킹 스페이스 등의 정보를 바탕으로 결정할 수 있습니다."
        }
      },
      {
        "@type": "Question", 
        name: "어떤 도시가 가장 인기가 많나요?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "현재 부산, 제주시, 강릉이 가장 인기 있는 노마드 도시입니다. 각각 바다, 자연, 카페 문화 등의 장점이 있습니다."
        }
      },
      {
        "@type": "Question",
        name: "월 생활비는 얼마나 드나요?",
        acceptedAnswer: {
          "@type": "Answer", 
          text: "도시에 따라 다르지만, 평균 80만원부터 220만원 사이입니다. 서울과 제주가 상대적으로 높고, 지방 도시들은 더 저렴합니다."
        }
      }
    ]
  };

  return <JsonLd data={faqData} />;
}