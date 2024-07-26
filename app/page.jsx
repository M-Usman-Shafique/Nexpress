// app/page.jsx [main "page.jsx" file]
"use client";
import { useSession, signIn } from "next-auth/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { IconCloudDemo } from "./components/ui/IconCloudDemo";

export default function page() {
  const { data: session } = useSession();

  const handleSignIn = async () => {
    await signIn();
  };

  return (
    <div className="flex flex-col justify-center items-center">
    <main className="flex flex-col justify-center items-center gap-20 h-[70vh]">
      {session ? (
        <>
          <h1 className="text-3xl font-extrabold text-[#E6EDF3] font-cursive">
            Hi, {session.user.name}!
          </h1>
          <Link href="/posts">
            <button className="glass-button px-6 py-3 rounded-lg text-white text-xl font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:bg-opacity-20">
              Explore{" "}
              <FontAwesomeIcon icon={faArrowRight} className="text-lg" />
            </button>
          </Link>
        </>
      ) : (
        <>
          <p className="text-4xl sm:text-7xl font-bold relative z-20 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 py-8">
            NEXPRESS
          </p>
          <button
            onClick={handleSignIn}
            className="glass-button px-6 py-3 rounded-full text-white text-xl font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:bg-opacity-20"
          >
            Get Started{" "}
            <FontAwesomeIcon icon={faArrowRight} className="text-lg" />
          </button>
        </>
      )}
    </main>
    <IconCloudDemo />
</div>
  );
}
