import React, { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

export const InfiniteMovingCards = ({
  items = [],
  direction = "left",
  speed = "low",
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
        direction === "left" ? "forwards" : "reverse",
      );
    }
  };

  const getSpeed = () => {
    if (containerRef.current) {
      const duration =
        speed === "fast" ? "20s" : speed === "normal" ? "40s" : "60s";
      containerRef.current.style.setProperty("--animation-duration", duration);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {Array.isArray(items) &&
          items.map((item) => (
            <li
              className="moving-cards relative flex-shrink-0 rounded-2xl border border-b-0 border-gray-900 bg-white bg-opacity-10 px-6 py-10 shadow-lg backdrop-blur-lg backdrop-filter"
              style={{
                background:
                  "linear-gradient(180deg, rgba(75,85,99,0.7), rgba(17,24,39,0.7))",
              }}
              key={item.id}
            >
              <div className="flex h-full flex-col items-center justify-center text-[#E6EDF3]">
                <div className="flex flex-col items-center px-4 pb-3">
                  <img
                    src={item.img}
                    alt={item.author}
                    className="mb-4 h-16 w-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-center text-lg font-bold">
                      &quot;{item.quote}&quot;
                    </h3>
                  </div>
                  <div className="mt-2 text-gray-400">— {item.author}</div>
                </div>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
};
