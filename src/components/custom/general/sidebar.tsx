"use client";

import {
  Home,
  FileText,
  LogOut,
  Search,
  Monitor,
  Grid2X2Plus,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";
import { useUser } from "@/hooks/useUser";

const url = "/user/home";
const navItems = [
  { label: "Home", icon: Home, href: `${url}` },
  { label: "Create", icon: Monitor, href: `${url}/create-presentation` },
  { label: "Find", icon: Search, href: `${url}/find` },
  { label: "MyNotes", icon: FileText, href: `${url}/notes` },
  {
    label: "MyPresentations",
    icon: Grid2X2Plus,
    href: `${url}/mypresentations`,
  },
];

export default function Sidebar() {
  const { user } = useUser();
  const logout = useLogout();

  return (
    <aside className={user ? `border-r  flex flex-col p-4  w-[60px] overflow-hidden` : ""}>
      {user ? (
        <div className="w-full flex flex-col h-full">
          <nav className="flex flex-col items-center justify-center space-y-3 flex-1 mt-4 p-2">
            {navItems.map(({ label, icon: Icon, href }) => (
              <Link
                key={label}
                href={href}
                className="flex p-2 rounded-md border   justify-center items-center gap-3 text-sm font-medium text-muted-foreground hover:text-red-300 hover:border-red-300 transition"
              >
                <Icon className="h-4 w-4 min-h-4 min-w-4" />
              </Link>
            ))}
            <Button
              onClick={logout}
              variant="outline"
              className="mt-auto border-red-400 flex gap-2 items-center"
            >
              <LogOut className="" />
            </Button>
          </nav>
        </div>
      ) : (
        <></>
      )}
    </aside>
  );
}
