// app/profile/page.jsx
"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "../components/Loading";
import Particles from "../components/ui/Particles";
import { useAuth } from "../outh/AuthProvider";

export default function Profile() {
  const { data: session, status } = useSession();
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated" && !user) {
      router.push("/");
    }
  }, [status, user, router]);

  if ((!session || !session.user) && !user) {
    return (
      <div className="flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  const profileUser = session?.user || user;

  return (
    <div className="z-10 flex flex-col justify-center
    items-center h-[60vh]">
      <Particles />
      <div className="profile-avatar">
        <img
          src={profileUser.image || profileUser.photoURL}
          alt="Profile Avatar"
          className="rounded-full"
          style={{ width: "auto", height: 200 }}
        />
      </div>
      <h1 className="text-4xl font-bold text-yellow-400">
        {profileUser.name || profileUser.displayName}
      </h1>
      <p className="text-lg text-gray-500">
        {profileUser.email}
      </p>
    </div>
  );
}
