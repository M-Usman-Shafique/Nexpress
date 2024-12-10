import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/app/components/nav/dropdown-menu";
import { Avatar, AvatarFallback } from "@/app/components/nav/avatar";
import { LuLogOut } from "react-icons/lu";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function CustomDropdown({
  user,
  onSignOut,
  closeSheet,
  links = [],
}) {
  const { data: session } = useSession();
  const [align, setAlign] = useState("center");

  useEffect(() => {
    const updateAlignment = () => {
      setAlign(window.innerWidth >= 1024 ? "end" : "center"); // Use 'end' on large screens, 'center' on small screens
    };

    updateAlignment(); // Set on component mount
    window.addEventListener("resize", updateAlignment); // Update on window resize

    return () => {
      window.removeEventListener("resize", updateAlignment); // Clean up listener
    };
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="h-12 w-auto cursor-pointer lg:h-7">
          <img src={user.image || "/placeholder-user.jpg"} alt={user.name} />
          <AvatarFallback>{user.name[0]}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align}>
        <div className="flex items-center gap-2 rounded-md px-2 hover:bg-white/5">
          <Link href="/profile" onClick={closeSheet} prefetch={false}>
            <div className="flex items-center gap-2 p-2">
              <Avatar className="h-8 w-auto">
                <img
                  src={session.user.image || "/placeholder-user.jpg"}
                  alt={session.user.name}
                />
                <AvatarFallback>{session.user.name[0]}</AvatarFallback>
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
        {links.length > 0 && <DropdownMenuSeparator />}
        <DropdownMenuItem
          onClick={onSignOut}
          className="cursor-pointer text-sm text-red-500 hover:bg-white/5"
        >
          <LuLogOut className="mr-2 text-base" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
