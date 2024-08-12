import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { RiLogoutCircleLine } from "react-icons/ri";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/app/components/nav/dropdown-menu";
import { Button } from "@/app/components/nav/button";
import { Avatar, AvatarFallback } from "@/app/components/nav/avatar";
import { Sheet, SheetTrigger, SheetContent } from "@/app/components/nav/sheet";
import { useSession, signOut, signIn } from "next-auth/react";
import { useAuth } from "../outh/AuthProvider";
import Logo from "@/public/logo.png";
import { RiBloggerLine } from "react-icons/ri";
import { AiOutlineHome } from "react-icons/ai";
import Menu from "./Menu";
import { usePathname } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function Navbar() {
  const { data: session } = useSession();
  const { user, signInWithGoogle, signOutUser } = useAuth();
  const pathname = usePathname();
  const [isSignInOpen, setSignInOpen] = useState(false);

  const signInRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (signInRef.current && !signInRef.current.contains(event.target)) {
        setSignInOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [signInRef]);

  const handleSignOut = async () => {
    if (session) {
      await signOut();
    } else if (user) {
      await signOutUser();
    }
  };

  const handleSignIn = () => {
    setSignInOpen(true);
  };

  const handleProviderSignIn = async (provider) => {
    setSignInOpen(false);
    if (provider === "github") {
      await signIn("github");
    } else if (provider === "google") {
      await signInWithGoogle();
    }
  };

  return (
    <header
      id="navi"
      className="glass-navbar fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-between md:px-6 lg:px-6 sm:px-8"
    >
      <Link href="/" className="flex items-center gap-1" prefetch={false}>
        <Image
          src={Logo}
          alt="Logo"
          width={24}
          height={35}
          quality={100}
          className="h-8 w-auto"
        />
        <h3 className="inline font-bold text-2xl">
          <span className="text-cyan-700">Nex</span>
          <span className="text-slate-300">Press</span>
        </h3>
      </Link>
      {pathname === "/" && <Menu />}
      <nav className="hidden items-center gap-5 lg:flex">
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-md bg-background p-2 text-lg font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
          prefetch={false}
        >
          Home
        </Link>
        <Link
          href="/posts"
          className="inline-flex h-9 items-center justify-center rounded-md bg-background p-2 text-lg font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
          prefetch={false}
        >
          Blog
        </Link>
        {session || user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-9 w-auto cursor-pointer">
                {session?.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name}
                    className="w-full h-full object-cover"
                  />
                ) : user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User Avatar"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xl font-semibold text-white">
                    {session?.user?.name?.[0] || user?.displayName?.[0]}
                  </span>
                )}
                <AvatarFallback>
                  {session?.user?.name?.[0] || user?.displayName?.[0]}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <Link href="/profile" prefetch={false}>
                <div className="flex items-center gap-2 hover:bg-gray-600 p-2">
                  <Avatar className="h-8 w-8">
                    {session?.user?.image || user?.photoURL ? (
                      <img
                        src={session?.user?.image || user?.photoURL}
                        alt={
                          session?.user?.name ||
                          user?.displayName ||
                          "User Avatar"
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-xl font-semibold text-white">
                        {session?.user?.name?.[0] || user?.displayName?.[0]}
                      </span>
                    )}
                  </Avatar>
                  <div className="grid gap-0.5 leading-none">
                    <div className="font-semibold">
                      {session?.user?.name || user?.displayName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {session?.user?.email || user?.email}
                    </div>
                  </div>
                </div>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="flex items-center cursor-pointer hover:bg-red-600 text-base"
              >
                <RiLogoutCircleLine className="mr-2" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <>
            <Button
              onClick={handleSignIn}
              variant="outline"
              className="btn-signin text-white glass-button px-4 py-2 rounded-full active:scale-95"
            >
              Sign in
            </Button>
            {isSignInOpen && (
              <div
                ref={signInRef}
                className="absolute top-16 right-5 rounded-md shadow-lg bg-gray-950 ring-1 ring-gray-200 ring-opacity-80 text-white px-2 py-1"
              >
                <div>
                  <button
                    onClick={() => handleProviderSignIn("google")}
                    className="flex items-center gap-2 py-2 text-base w-full text-left hover:bg-gray-900"
                  >
                    <FcGoogle className="w-6 h-auto" />
                    Sign in with Google
                  </button>
                  <button
                    onClick={() => handleProviderSignIn("github")}
                    className="flex items-center gap-2 py-2 text-base w-full text-left hover:bg-gray-900"
                  >
                    <FaGithub className="w-6 h-auto" />
                    Sign in with GitHub
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden">
            <MenuIcon className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <div className="w-full">
            <div className="grid gap-5">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                prefetch={false}
              >
                <AiOutlineHome className="text-xl mr-1" />
                Home
              </Link>
              <Link
                href="/posts"
                className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                prefetch={false}
              >
                <RiBloggerLine className="text-xl mr-1" />
                Blog
              </Link>
              {session || user ? (
                <>
                  <Link
                    href="/profile"
                    prefetch={false}
                    className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium text-red-500 transition-colors hover:bg-red-600 focus:bg-red-600 focus:text-white focus:outline-none"
                  >
                    <RiLogoutCircleLine className="text-xl mr-1" />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleSignIn}
                    variant="outline"
                    className="btn-signin text-white glass-button px-4 py-2 rounded-full transition-transform duration-150 ease-in-out active:scale-95"
                  >
                    Sign in
                  </Button>
                  {isSignInOpen && (
                     <div
                     ref={signInRef}
                     className="absolute top-48 left-10 rounded-md shadow-lg bg-gray-950 ring-1 ring-gray-200 ring-opacity-80 text-white px-2 py-1"
                   >
                      <button
                    onClick={() => handleProviderSignIn("google")}
                    className="flex items-center gap-2 py-2 text-base w-full text-left hover:bg-gray-900"
                  >
                    <FcGoogle className="w-5 h-auto" />
                    Sign in with Google
                  </button>
                  <button
                    onClick={() => handleProviderSignIn("github")}
                    className="flex items-center gap-2 py-2 text-base w-full text-left hover:bg-gray-900"
                  >
                    <FaGithub className="w-5 h-auto" />
                    Sign in with GitHub
                  </button>
                      </div>
                  )}
                </>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

function MenuIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
