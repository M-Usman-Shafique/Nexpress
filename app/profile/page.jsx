// app/profile/page.jsx
"use client";
import Image from "next/image";
import { useSession } from "next-auth/react";

function Profile() {
  const { data: session } = useSession();

  return (
    <div className="profile-info">
      {session && (
        <>
        <div className="profile-avatar">
        <img src={session.user.image} alt="Profile Avatar" className="avatar" style={{width: 'auto', height: 120}}/>
        </div>
          <h1>{session.user.name}</h1>
          <p>{session.user.email}</p>
        </>
      )}
    </div>
  );
}

export default Profile;