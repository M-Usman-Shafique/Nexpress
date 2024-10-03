// app/profile/page.jsx
"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "../components/Loading";
// import Particles from "../components/ui/Particles";

export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (!session || !session.user) {
    return (
      <div className="flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  const profileUser = session?.user;

  return (
    <div className="z-10 flex flex-col justify-center
    items-center h-[60vh]">
      {/* <Particles /> */}
      <div className="profile-avatar">
        <img
          src={profileUser.image}
          alt="Profile Avatar"
          className="rounded-full w-auto h-36 md:h-64 lg:h-44"
        />
      </div>
      <h1 className="text-2xl md:text-4xl lg:text-3xl font-bold text-[#0E7490]">
        {profileUser.name}
      </h1>
      <p className="text-lg text-gray-500">
        {profileUser.email}
      </p>
    </div>
  );
}
