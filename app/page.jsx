// app/page.jsx [main "page.jsx" file]
"use client";
import { useSession, signIn } from "next-auth/react";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();

  const handleSignIn = async () => {
    await signIn();
  };

  return (
    <main className="flex flex-col justify-center items-center gap-20 h-[70vh]">
      {session ? (
        <>
          <h1 className="text-3xl font-extrabold text-[#E6EDF3] font-cursive">
            WELCOME {session.user.name}!
          </h1>
          <Link href="/posts">
          <button className="glass-button px-6 py-3 rounded-lg text-white text-xl font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:bg-opacity-20">
        Explore &#129130;
      </button>
          </Link>
        </>
      ) : (
        <button
          onClick={handleSignIn}
          className="glass-button px-6 py-3 rounded-full text-white text-xl font-semibold transition duration-300 ease-in-out transform hover:scale-105 hover:bg-opacity-20"
        >
          Get Started &#129130;
        </button>
      )}
    </main>
  );
}
