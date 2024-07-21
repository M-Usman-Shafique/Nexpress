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

  if (status === "loading") {
    return <Loading />;
  }

  if (!session || !session.user) {
    return (
      <div className="h-full">
        <div className="lds-spinner">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center mt-12">
      {/* {session && ( */}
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
      {/* )} */}
    </div>
  );
}

export default Profile;
