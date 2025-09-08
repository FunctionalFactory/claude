"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MobileMenuButton() {
  return (
    <Button 
      variant="ghost" 
      size="icon"
      onClick={() => {
        // 현재는 단순히 console.log만 출력
        console.log("Mobile menu clicked");
      }}
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">메뉴 열기</span>
    </Button>
  );
}