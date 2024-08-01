"use client";
import { useSession, signIn } from "next-auth/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { IconCloudDemo } from "./components/ui/IconCloudDemo";
import Carousel from "./components/ui/Carousel";
import Menu from "./components/Menu";

export default function Page() {
  const { data: session } = useSession();

  const handleSignIn = async () => {
    await signIn();
  };

  return (
    <main className="flex flex-col justify-center items-center min-h-screen p-4 overflow-hidden">
      <Menu />
      <div id="hero" className="flex flex-col justify-center items-center gap-10 md:gap-20 w-full" style={{ height: 'calc(100vh - 9.5rem)' }}>
        {session ? (
          <>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#E6EDF3] font-cursive text-center">
              Hi, {session.user.name}!
            </h1>
            <Link href="/posts">
              <button className="glass-button lg:px-5 lg:py-3 sm:px-4 sm:py-3 md:px-4 md:py-3 rounded-full text-white text-sm sm:text-base md:text-lg lg:text-xl font-semibold transform transition-transform duration-150 ease-in-out active:scale-95">
                Explore{" "}
                <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
              </button>
            </Link>
          </>
        ) : (
          <>
            <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold relative z-20 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 py-8 text-center">
              NEXPRESS
            </p>
            <button
              onClick={handleSignIn}
              className="glass-button lg:px-5 lg:py-3 sm:px-4 sm:py-3 md:px-4 md:py-3 rounded-full text-white text-sm sm:text-base md:text-lg lg:text-xl font-semibold transform transition-transform duration-150 ease-in-out active:scale-95"
            >
              Get Started{" "}
              <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
            </button>
          </>
        )}
      </div>
      <div id="cloud" className="w-full flex justify-center overflow-hidden">
        <IconCloudDemo />
      </div>
      <div id="card" className="w-full overflow-hidden">
        <Carousel/>
      </div>
    </main>
  );
}
