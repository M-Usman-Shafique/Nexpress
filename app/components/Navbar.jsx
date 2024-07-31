// app/components/Navbar.jsx
import Link from "next/link";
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
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPowerOff, faBlog } from "@fortawesome/free-solid-svg-icons";
import { Home } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  const handleSignOut = async () => {
    await signOut();
  };

  const handleSignIn = async () => {
    await signIn();
  };

  return (
        <header className="glass-navbar fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-between md:px-6 lg:px-6 sm:px-8">
      <Link href="/" className="flex items-center gap-1" prefetch={false}>
        <Image
          src={Logo}
          alt="Logo"
          width={24}
          height={35}
          quality={100}
          className="h-8 w-auto"
          
        />
        <h3 className="inline font-bold text-2xl" >
          <span className="text-cyan-700">Nex</span>
          <span className="text-slate-300">Press</span>
        </h3>
      </Link>
      <nav className="hidden items-center gap-2 lg:flex">
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-md bg-background px-4 py-2 text-lg font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
          prefetch={false}
          
        >
          Home
        </Link>
        <Link
          href="/posts"
          className="inline-flex h-9 items-center justify-center rounded-md bg-background px-4 py-2 text-lg font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
          prefetch={false}
          
        >
          Blog
        </Link>
        {session ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="h-9 w-auto cursor-pointer" >
                <img
                  src={session.user.image || "/placeholder-user.jpg"}
                  alt={session.user.name}
                />
                <AvatarFallback>{session.user.name[0]}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <Link href="/profile" prefetch={false}>
                <div className="flex items-center gap-2 hover:bg-gray-600 p-2">
                  <Avatar className="h-8 w-8">
                    <img
                      src={session.user.image || "/placeholder-user.jpg"}
                      alt={session.user.name}
                    />
                    <AvatarFallback>{session.user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="grid gap-0.5 leading-none">
                    <div className="font-semibold">{session.user.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {session.user.email}
                    </div>
                  </div>
                </div>
              </Link>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer hover:bg-red-600 text-base"
              >
                <FontAwesomeIcon icon={faPowerOff} className="mr-2" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button
            onClick={handleSignIn}
            variant="outline"
            className="btn-signin text-white glass-button px-4 py-2 rounded-full transition-transform duration-150 ease-in-out active:scale-95"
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
            <div className="grid gap-5">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                prefetch={false}
              >
                <Home height={22} width={22} className="mr-1"/>
                Home
              </Link>
              <Link
                href="/posts"
                className="inline-flex items-center justify-center rounded-md bg-background p-2 text-base font-medium transition-colors hover:bg-[#30363d] hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
                prefetch={false}
              >
                <FontAwesomeIcon icon={faBlog} className="text-xl mr-1" /> Blog
              </Link>
              {session ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className="flex justify-center cursor-pointer">
                      <Avatar className="h-9 w-auto">
                        <img
                          src={session.user.image || "/placeholder-user.jpg"}
                          alt={session.user.name}
                        />
                        <AvatarFallback>{session.user.name[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center">
                    <div className="flex items-center gap-2 p-2 hover:bg-gray-600">
                      <Link
                        href="/profile"
                        prefetch={false}
                        className="cursor-pointer"
                      >
                        <div className="flex gap-2">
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
                              {session.user.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {session.user.email}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="cursor-pointer hover:bg-red-600"
                    >
                      <FontAwesomeIcon
                        icon={faPowerOff}
                        className="text-base mr-2"
                      />{" "}
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={handleSignIn}
                  variant="outline"
                  className="bg-slate-100 text-black transition-transform duration-700 ease-in-out active:scale-95"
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
