// app/components/Navbar.jsx
import Link from "next/link";
import Image from "next/image";
import Logo from "./nexlogo.png";
import { useSession, signOut, signIn } from "next-auth/react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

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
    router.push("/profile");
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
    <nav className="navbar">
      <Link href="/" className="logo-link">
        <div className="nav-logo">
          <Image
            src={Logo}
            alt="nexpress logo"
            width={75}
            height={75}
            placeholder="blur"
            quality={100}
            className="logo"
          />
          <h3>NexPress</h3>
        </div>
      </Link>
      <div className="nav-links-div">
        <div className="navbar-links">
          <Link href="/" className="nav-links">
            <span className="navLinks-box">Home</span>
          </Link>
          <Link href="/posts" className="nav-links">
            <span className="navLinks-box">Blog</span>
          </Link>
        </div>
        {session ? (
          <div className="profile-dropdown" ref={dropdownRef}>
            <button onClick={toggleDropdown} className="profile-avatar">
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt="Profile Avatar"
                  className="avatar"
                />
              ) : (
                <div className="avatar-placeholder">{session.user.name[0]}</div>
              )}
            </button>
            {dropdownOpen && (
              <div className="dropdown-content">
                <button onClick={handleProfileClick} className="dropdown-item">
                  Profile
                </button>
                <button onClick={handleSignOut} className="dropdown-item">
                  Signout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={handleSignIn} className="btn-sign">
            Signin
          </button>
        )}
      </div>
    </nav>
  );
}
