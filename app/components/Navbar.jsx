import Link from "next/link";
import { TbMenu2 } from "react-icons/tb";
import Image from "next/image";
import { Button } from "@/app/components/nav/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/app/components/nav/sheet";
import { useSession, signOut, signIn } from "next-auth/react";
import Logo from "@/public/logo.png";
import { RiBloggerLine } from "react-icons/ri";
import { AiOutlineHome } from "react-icons/ai";
import Menu from "./Menu";
import { usePathname } from "next/navigation";
import CustomDropdown from "./nav/CustomDropdown";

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
      className="glass-navbar fixed left-0 right-0 top-0 z-50 flex h-14 w-full items-center justify-between px-3 md:px-6 lg:px-6"
    >
      <Link href="/" className="flex items-center gap-1" prefetch={false}>
        <Image
          src={Logo}
          alt="Logo"
          width={35}
          height={35}
          quality={100}
          className="h-7 w-auto"
        />
        <h3 className="inline text-xl font-bold">
          <span className="text-cyan-700">Nex</span>
          <span className="text-slate-400">Press</span>
        </h3>
      </Link>
      {pathname === "/" && <Menu />}
      <nav className="hidden items-center gap-3 lg:flex">
        <Link
          href="/"
          className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center rounded-lg px-3 py-1 font-medium transition-colors hover:bg-[#30363d] hover:text-slate-300 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
          prefetch={false}
        >
          Home
        </Link>
        <Link
          href="/posts"
          className="bg-background hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 inline-flex items-center justify-center rounded-lg px-3 py-1 font-medium transition-colors hover:bg-[#30363d] hover:text-slate-300 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
          prefetch={false}
        >
          Blog
        </Link>
        {session ? (
          <CustomDropdown
            user={session.user}
            onSignOut={handleSignOut}
            links={[
              { label: "Profile", href: "/profile", icon: AiOutlineHome },
            ]}
          />
        ) : (
          <Button
            onClick={handleSignIn}
            variant="outline"
            size="sm"
            className="glass-button rounded-full hover:bg-white/15 active:scale-95"
          >
            Sign in
          </Button>
        )}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden">
            <TbMenu2 className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle></SheetTitle>
            <SheetDescription></SheetDescription>
          </SheetHeader>
          <Link
            href="/"
            onClick={closeSheet}
            className="flex items-center justify-center rounded-md p-2 text-2xl font-medium transition-colors hover:bg-white/15 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
            prefetch={false}
          >
            <AiOutlineHome className="mr-2 text-3xl" />
            Home
          </Link>
          <Link
            href="/posts"
            onClick={closeSheet}
            className="flex items-center justify-center rounded-md p-2 text-2xl font-medium transition-colors hover:bg-white/15 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
            prefetch={false}
          >
            <RiBloggerLine className="mr-2 text-3xl" />
            Blog
          </Link>
          {session ? (
            <div className="flex justify-center">
              <CustomDropdown
                user={session.user}
                onSignOut={handleSignOut}
                closeSheet={closeSheet}
                links={[
                  { label: "Profile", href: "/profile", icon: AiOutlineHome },
                ]}
              />
            </div>
          ) : (
            <Button
              onClick={handleSignIn}
              variant="outline"
              className="btn-signin glass-button rounded-full px-4 py-2 text-xl text-white active:scale-95"
            >
              Sign in
            </Button>
          )}
        </SheetContent>
      </Sheet>
    </header>
  );
}
