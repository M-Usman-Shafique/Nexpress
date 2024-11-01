// app/components/ui/Carousel.jsx
"use client";
import { InfiniteMovingCards } from "./infinite-moving-cards";
import { quotes } from "@/app/utils/quotes";

export default function Carousel() {
  return (
    <div className="relative flex h-[40rem] flex-col items-center justify-center overflow-hidden rounded-md antialiased">
      <InfiniteMovingCards items={quotes} direction="right" speed="low" />
    </div>
  );
}
