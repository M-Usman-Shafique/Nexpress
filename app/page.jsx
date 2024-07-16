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
    <main className="welcome">
      {session ? (
        <>
          <h1 className="note">
            WELCOME {session.user.name}!
          </h1>
          <Link href="/posts">
          <button>Explore &#129130;</button>
          </Link>
        </>
      ) : (
        <button onClick={handleSignIn}>Get Started &#129130;</button>
      )}
    </main>
  );
}
