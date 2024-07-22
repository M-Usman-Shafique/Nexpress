// app/components/Navbar.jsx
import Link from "next/link";
import Image from "next/image";
import Logo from "./nexlogo.png";
import { useSession, signOut, signIn } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup, faPowerOff } from "@fortawesome/free-solid-svg-icons";
import { faUser, faUserCircle } from "@fortawesome/free-regular-svg-icons";

export default function Navbar() {
  const { data: session } = useSession();
  const dropdownRef = useRef(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    setDropdownOpen(false);
    await signOut();
  };

  const handleSignIn = async () => {
    await signIn();
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleProfileClick = () => {
    setDropdownOpen(false);
    if (session) {
      router.push("/profile");
    } else {
      signIn();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // Clicked outside dropdown, close it
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="flex justify-between items-center bg-[#010409] h-15 py-3 px-8 border-b border-[#30363d]">
      <Link href="/" className="no-underline">
        <div className="flex justify-center items-center gap-1.5">
          <Image
            src={Logo}
            alt="nexpress logo"
            width={75}
            height={75}
            // placeholder="blur"
            quality={100}
            className="h-9 w-auto"
          />
          <h3 className="inline font-bold text-lg">
            <span className="text-cyan-700">Nex</span>
            <span className="text-slate-300">Press</span>
          </h3>
          {/* <FontAwesomeIcon icon={faLayerGroup} className="text-3xl text-cyan-700"/>
          <h3 className="text-cyan-700 text-lg font-bold">NexPress</h3> */}
        </div>
      </Link>
      <div className="flex items-center gap-6">
        <div className="flex justify-center items-center gap-3">
          <Link
            href="/"
            className="no-underline text-[#E6EDF3] text-lg font-semibold transition-colors duration-300 ease"
          >
            <span className="flex items-center justify-center px-3 py-1 transition-all duration-200 ease-in-out rounded hover:bg-[#30363d]">
              Home
            </span>
          </Link>
          <Link
            href="/posts"
            className="no-underline text-[#E6EDF3] text-lg font-semibold transition-colors duration-300 ease"
          >
            <span className="flex items-center justify-center px-3 py-1 transition-all duration-200 ease-in-out rounded hover:bg-[#30363d]">
              Blog
            </span>
          </Link>
        </div>
        {session ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center cursor-pointer border-none bg-none"
            >
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt="Profile Avatar"
                  className="w-auto h-10 rounded-full mr-2"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#30363d] flex justify-center items-center text-xl text-[#c9d1d9]">
                  {session.user.name[0]}
                </div>
              )}
            </button>
            {dropdownOpen && (
              <div className="absolute top-full right-0 bg-[#161b22] shadow-lg rounded-lg z-10 min-w-[180px] max-w-[300px]">
                <button
                  onClick={handleProfileClick}
                  className="block w-full px-4 py-3 text-left text-lg text-[#c9d1d9] bg-none border-none cursor-pointer hover:bg-[#30363d] hover:rounded-t-lg"
                >
                  <FontAwesomeIcon
                    icon={faUserCircle}
                    className="text-lg mr-1"
                  />{" "}
                  Profile
                </button>
                <button
                  onClick={handleSignOut}
                  className="block w-full px-4 py-3 text-left text-lg text-[#c9d1d9] bg-none border-none cursor-pointer hover:bg-red-600 hover:rounded-b-lg"
                >
                  <FontAwesomeIcon
                    icon={faPowerOff}
                    className="text-base mr-2"
                  />
                  Sign out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleSignIn}
            className="btn-signin px-5 pb-2 pt-1 rounded-sm text-white text-sm font-normal transition duration-300 ease-in-out bg-slate-800 hover:bg-slate-700 border-none"
          >
            Sign in
          </button>
        )}
      </div>
    </nav>
  );
}
