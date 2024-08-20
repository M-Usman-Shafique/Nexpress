// app/components/ui/Carousel.jsx
"use client";
import { InfiniteMovingCards } from "./infinite-moving-cards";
import { quotes } from "@/app/utils/quotes";

export default function Carousel() {

  return (
    <div className="h-[40rem] rounded-md flex flex-col antialiased items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards items={quotes} direction="right" speed="normal" />
    </div>
  );
}
