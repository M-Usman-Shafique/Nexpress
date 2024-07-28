// app/profile/page.jsx
"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "../components/Loading";

function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/api/auth/signin");
    }
  }, [status, router]);

  if (!session || !session.user) {
    return (
      <div className="flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center h-[50vh]">
      <>
        <div className="profile-avatar">
          <img
            src={session.user.image}
            alt="Profile Avatar"
            className="rounded-full"
            style={{ width: "auto", height: 120 }}
          />
        </div>
        <h1 className="text-2xl font-bold">{session.user.name}</h1>
        <p className="text-lg text-gray-500">{session.user.email}</p>
      </>
    </div>
  );
}

export default Profile;
