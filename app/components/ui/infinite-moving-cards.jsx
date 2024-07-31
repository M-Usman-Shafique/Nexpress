// app/components/ui/infinite-moving-cards.jsx
"use client";
import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const InfiniteMovingCards = ({
  items = [],
  direction = "left",
  speed = "fast",
  pauseOnHover = false,
  className,
}) => {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    addAnimation();
  }, [items]);

  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        scrollerRef.current.appendChild(duplicatedItem);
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
      const duration = speed === "fast" ? "10s" : speed === "normal" ? "40s" : "80s";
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
        {Array.isArray(items) && items.map((item) => (
          <li
            className="moving-cards w-[200px] sm:w-[300px] md:w-[300px] lg:w-[350px] xl:w-[350px] max-w-full relative rounded-2xl border border-b-0 flex-shrink-0 border-gray-900 px-6 py-10 bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg shadow-lg"
            style={{
              background: "linear-gradient(180deg, rgba(75,85,99,0.7), rgba(17,24,39,0.7))",
            }}
            key={item.id}
          >
            <Link href={`/post/${item.uri}`} className="no-underline text-[#E6EDF3]">
              {item.featuredImage?.node?.sourceUrl && (
                <img
                  src={item.featuredImage.node.sourceUrl}
                  alt={item.featuredImage.node.altText}
                  className="w-full h-auto object-cover "
                />
              )}
              <div className="px-4 py-3">
                <h3 className="text-lg font-bold truncate">{item.title}</h3>
                <div className="text-gray-400">
                  {new Date(item.date).toLocaleDateString()} — by {item.author.node.name}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
