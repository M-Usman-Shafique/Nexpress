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
import Logo from "@/public/logo.png";
import { RiBloggerLine } from "react-icons/ri";
import { AiOutlineHome } from "react-icons/ai";
import Menu from "./Menu";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOut({ redirect: false });
  };

  const handleSignIn = async () => {
    await signIn("github");
  };

  const closeSheet = () => {
    document.querySelector("[data-state=open]").click();
  };

  return (
    <header
      id="navi"
      className="glass-navbar fixed left-0 right-0 top-0 z-50 flex h-16 w-full items-center justify-between sm:px-8 md:px-6 lg:px-6"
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
        <h3 className="inline text-2xl font-bold">
          <span className="text-cyan-700">Nex</span>
          <span className="text-[#a4cbd7]">Press</span>
        </h3>
      </Link>
      {pathname === "/" && <Menu />}
      <nav className="hidden items-center gap-5 lg:flex">
        <Link
          href="/"
          className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex h-9 items-center justify-center rounded-md p-2 text-lg font-medium transition-colors hover:bg-[#30363d] focus:outline-none disabled:pointer-events-none disabled:opacity-50"
          prefetch={false}
        >
          Home
        </Link>
        <Link
          href="/posts"
          className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex h-9 items-center justify-center rounded-md p-2 text-lg font-medium transition-colors hover:bg-[#30363d] focus:outline-none disabled:pointer-events-none disabled:opacity-50"
          prefetch={false}
        >
          Blog
        </Link>
        {session ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-9 w-auto cursor-pointer">
                <img
                  src={session.user.image || "/placeholder-user.jpg"}
                  alt={session.user.name}
                />
                <AvatarFallback>{session.user.name[0]}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <Link href="/profile" prefetch={false}>
                <div className="flex items-center gap-2 px-2 py-1 hover:bg-gray-800">
                  <Avatar className="h-8 w-8">
                    <img
                      src={session.user.image || "/placeholder-user.jpg"}
                      alt={session.user.name}
                    />
                    <AvatarFallback>{session.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="grid gap-0.5 leading-none">
                    <div className="font-semibold">{session?.user?.name}</div>
                    <div className="text-muted-foreground text-sm">
                      {session?.user?.email}
                    </div>
                  </div>
                </div>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="flex cursor-pointer items-center text-base hover:bg-red-600"
              >
                <RiLogoutCircleLine className="mr-2" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            onClick={handleSignIn}
            variant="outline"
            className="btn-signin glass-button rounded-full px-4 py-2 text-white active:scale-95"
          >
            Sign in
          </Button>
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
            <div className="grid gap-12">
              <Link
                href="/"
                onClick={closeSheet}
                className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center rounded-md p-2 text-2xl font-medium transition-colors hover:bg-[#30363d] focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                prefetch={false}
              >
                <AiOutlineHome className="mr-1 text-3xl" />
                Home
              </Link>
              <Link
                href="/posts"
                onClick={closeSheet}
                className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center rounded-md p-2 text-2xl font-medium transition-colors hover:bg-[#30363d] focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                prefetch={false}
              >
                <RiBloggerLine className="mr-1 text-3xl" />
                Blog
              </Link>
              {session ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className="flex cursor-pointer justify-center">
                      <Avatar className="h-14 w-auto">
                        <img
                          src={session.user.image || "/placeholder-user.jpg"}
                          alt={session.user.name}
                        />
                        <AvatarFallback>{session.user.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center">
                    <div className="flex items-center gap-2 px-2 hover:bg-gray-800">
                      <Link
                        href="/profile"
                        onClick={closeSheet}
                        prefetch={false}
                      >
                        <div className="flex items-center gap-2 p-2 hover:bg-gray-800">
                          <Avatar className="h-8 w-8">
                            <img
                              src={
                                session.user.image || "/placeholder-user.jpg"
                              }
                              alt={session.user.name}
                            />
                            <AvatarFallback>
                              {session.user.name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className="grid gap-0.5 leading-none">
                            <div className="font-semibold">
                              {session?.user?.name || user?.displayName}
                            </div>
                            <div className="text-muted-foreground text-sm">
                              {session?.user?.email || user?.email}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="cursor-pointer py-4 hover:bg-red-600"
                    >
                      <RiLogoutCircleLine className="mr-2" /> Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={handleSignIn}
                  variant="outline"
                  className="btn-signin glass-button rounded-full px-4 py-2 text-white active:scale-95"
                >
                  Sign in
                </Button>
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
