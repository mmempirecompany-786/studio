
'use client';

import Image from "next/image";
import Link from "next/link";
import { CircleUser, Search, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarInput,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { SidebarNav } from "@/components/sidebar-nav";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useAppData } from "@/lib/app-data";
import { VoiceNotificationManager } from "@/components/voice-notification-manager";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { employees } = useAppData();
  // Simulate a logged-in user
  const currentUser = employees[2]; // Charlie Brown (Cashier)

  const userAvatar = PlaceHolderImages.find((img) => img.id === "user1");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // You can return a skeleton loader here if you want
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <Link
            href="/"
            className="flex items-center gap-2 font-headline text-lg font-semibold text-primary"
          >
            <Icons.logo className="h-6 w-6" />
            <span className="text-sidebar-foreground">AMPF Admin</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter>
          {/* User profile can go here */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
          <SidebarTrigger className="md:hidden" />
          <div className="w-full flex-1">
            {/* Search can be added back if needed */}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                {userAvatar ? (
                  <Image
                    src={userAvatar.imageUrl}
                    width={36}
                    height={36}
                    alt="User Avatar"
                    className="rounded-full"
                    data-ai-hint={userAvatar.imageHint}
                  />
                ) : (
                  <CircleUser className="h-5 w-5" />
                )}
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </SidebarInset>
      <VoiceNotificationManager />
    </SidebarProvider>
  );
}
