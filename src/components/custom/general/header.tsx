"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/hooks/useLogout";

import { useRouter } from "next/navigation";
import { ThemeSelector } from "./ThemeSelector";
import Image from "next/image";
import { Account } from "@/lib/queries/server/getAccount";
import {
  Home,
  LogOut,
  Menu,
  Notebook,
  Presentation,
  Settings,
} from "lucide-react";

interface Props {
  account: Account | null;
  title?: string;
}

export default function Header({ account }: Props) {
  const router = useRouter();
  const logout = useLogout();
  //console.log(account);

  return (
    <header className="flex fixed z-50 w-screen bg-background  items-center justify-between border-b px-6 py-3">
      <div className="cursor-pointer" onClick={() => router.push("/")}>
        <Image
          loading="eager"
          width={150}
          height={50}
          alt="logo.svg"
          src="/logo.svg"
        />
      </div>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Menu className="hover:cursor-pointer" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48" align="end">
            <DropdownMenuLabel>Navigator</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/user/home")}>
              <Home /> Home
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/user/home/notes")}>
              <Notebook /> Notes
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => router.push("/user/home/mypresentations")}
            >
              <Presentation />
              Presentations
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeSelector />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer">
              {account ? (
                <Image
                  width={60}
                  height={50}
                  alt="U"
                  src={
                    account.profile_image_url
                      ? process.env.NEXT_PUBLIC_SUPABASE_PROFILE_PICTURE_URL +
                        account.profile_image_url
                      : "/globe.svg"
                  }
                />
              ) : (
                <AvatarFallback>U</AvatarFallback>
              )}
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-48" align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/user/settings")}>
              <Settings /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-red-500">
              <LogOut /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
