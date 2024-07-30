// app/components/ui/infinite-moving-cards.jsx
"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = false,
  className,
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);

  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, []);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }

  const getDirection = () => {
    if (containerRef.current) {
      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "left" ? "forwards" : "reverse"
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      const duration = speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s";
      containerRef.current.style.setProperty("--animation-duration", duration);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
 {items.map((item, idx) => (
  <li
    className="moving-cards w-[350px] max-w-full relative rounded-2xl border border-b-0 flex-shrink-0 border-slate-700 px-6 py-16 md:w-[450px] bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg shadow-lg"
    style={{
      background: "linear-gradient(180deg, rgba(75,85,99,0.7), rgba(17,24,39,0.7))",
    }}
    key={idx}
  >
    <blockquote>
      <div
        aria-hidden="true"
        className="user-select-none -z-1 pointer-events-none absolute -left-0.5 -top-0.5 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"
      ></div>
      <span className="relative z-20 text-sm leading-[1.6] text-gray-100 font-normal">
        {item.quote}
      </span>
      <div className="relative z-20 mt-6 flex flex-row items-center">
        <span className="flex flex-col gap-1">
          <span className="text-sm leading-[1.6] text-gray-400 font-normal">
            {item.name}
          </span>
          <span className="text-sm leading-[1.6] text-gray-400 font-normal">
            {item.title}
          </span>
        </span>
      </div>
    </blockquote>
  </li>
))}

      </ul>
    </div>
  );
};