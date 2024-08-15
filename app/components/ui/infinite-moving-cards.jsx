import React, { useEffect, useState, useRef } from "react";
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
      const duration =
        speed === "fast" ? "10s" : speed === "normal" ? "30s" : "60s";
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
            className="moving-cards relative rounded-2xl border border-b-0 flex-shrink-0 border-gray-900 px-6 py-10 bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg shadow-lg"
            style={{
              background: "linear-gradient(180deg, rgba(75,85,99,0.7), rgba(17,24,39,0.7))",
            }}
            key={item.id}
          >
            <div className="text-[#E6EDF3] h-full flex flex-col items-center justify-center">
              <div className="px-4 pb-3 flex flex-col items-center">
                <img 
                  src={item.img} 
                  alt={item.author} 
                  className="w-16 h-16 object-cover rounded-full mb-4"
                />
                <div>
                  <h3 className="text-lg font-bold text-center">&quot;{item.quote}&quot;</h3>
                </div>
                <div className="text-gray-400 mt-2">
                  — {item.author}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
