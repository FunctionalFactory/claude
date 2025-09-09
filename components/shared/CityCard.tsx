'use client';

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Heart, MapPin, Wifi, Coffee } from "lucide-react";
import { City } from "@/lib/types";

export type CityData = City;

interface CityCardProps {
  city: CityData;
  showRank?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function CityCard({ 
  city, 
  showRank = false, 
  size = "md", 
  className = "" 
}: CityCardProps) {
  const sizeClasses = {
    sm: "min-h-[300px]",
    md: "min-h-[350px]",
    lg: "min-h-[400px]"
  };

  const formatBudget = (budget: number) => {
    if (budget >= 1000000) {
      return `${Math.round(budget / 100000) / 10}M`;
    }
    return `${Math.round(budget / 10000)}만원`;
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "HOT":
        return "bg-red-500 text-white";
      case "NEW":
        return "bg-green-500 text-white";
      case "RECOMMENDED":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <Link href={`/cities/${city.slug}`} className={className}>
      <Card className={`group cursor-pointer transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] active:scale-[0.98] active:transition-transform active:duration-75 flex flex-col overflow-hidden ${sizeClasses[size]} ring-0 hover:ring-2 hover:ring-primary/20`}>
        {/* 배경 이미지 영역 */}
        <div className="relative h-40 w-full flex-shrink-0 bg-gradient-to-br from-blue-100 to-green-100 overflow-hidden">
            {city.imageUrl ? (
              <Image
                src={city.imageUrl}
                alt={`${city.name} 도시 전경`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
              />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl transition-transform duration-500 group-hover:scale-110 bg-gradient-to-br from-blue-100 to-green-100">
                🏙️
              </div>
            )}
            {/* 호버 시 오버레이 효과 */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 ease-out" />

            {/* 랭킹 배지 */}
            {showRank && city.rank && (
              <div className="absolute top-3 left-3 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                {city.rank}
              </div>
            )}

            {/* 상태 배지 */}
            {city.status && (
              <Badge
                className={`absolute top-3 right-3 text-xs font-semibold ${getStatusColor(city.status)}`}
              >
                {city.status}
              </Badge>
            )}

            {/* 찜하기 버튼 */}
            <button 
              className="absolute bottom-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg group/heart"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // TODO: 찜하기 로직 구현
              }}
            >
              <Heart className="h-4 w-4 text-gray-600 group-hover/heart:text-red-500 group-hover/heart:fill-red-500 transition-all duration-200" />
            </button>
          </div>

        <CardContent className="p-3 sm:p-4 flex-1 flex flex-col">
          {/* 도시명 및 지역 */}
          <div className="mb-2">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors duration-300 leading-tight">{city.name}</h3>
            <div className="flex items-center text-xs sm:text-sm text-muted-foreground group-hover:text-gray-600 transition-colors duration-300">
              <MapPin className="h-3 w-3 mr-1 group-hover:text-primary transition-colors duration-300 flex-shrink-0" />
              <span className="truncate">{city.region}</span>
            </div>
          </div>

          {/* 평점 및 리뷰 */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-semibold">{city.rating}</span>
            </div>
            <span className="ml-2 text-xs text-muted-foreground">
              ({city.reviewCount.toLocaleString()}개 리뷰)
            </span>
          </div>

          {/* 월 생활비 */}
          <div className="mb-3">
            <span className="text-xs text-muted-foreground">월 생활비</span>
            <div className="text-lg font-bold text-primary">
              {formatBudget(city.monthlyBudget)}
            </div>
          </div>

          {/* 주요 지표 */}
          <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
            <div className="flex items-center">
              <Wifi className="h-3 w-3 mr-1 text-muted-foreground" />
              <span>와이파이 {city.highlights.wifi}/5</span>
            </div>
            <div className="flex items-center">
              <Coffee className="h-3 w-3 mr-1 text-muted-foreground" />
              <span>코워킹 {city.highlights.coworking}/5</span>
            </div>
          </div>

          {/* 태그들 */}
          <div className="flex flex-wrap gap-1 mb-3">
            {city.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {city.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{city.tags.length - 3}
              </Badge>
            )}
          </div>

          {/* 설명 (크기가 lg일 때만 표시) */}
          {size === "lg" && (
            <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
              {city.description}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}