"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  BookOpen,
  ChevronDown,
  LayoutDashboard,
  ShoppingCart,
  Users,
  Warehouse,
} from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { 
    href: "/menu", 
    label: "Menu", 
    icon: BookOpen,
    subItems: [
        { href: "/menu/items", label: "Items" },
        { href: "/menu/categories", label: "Categories" },
        { href: "/menu/deals", label: "Deals" },
        { href: "/menu/modifiers", label: "Modifier Groups" },
    ]
  },
  { 
    href: "/orders", 
    label: "Orders", 
    icon: ShoppingCart,
    subItems: [
        { href: "/orders/pending", label: "Pending" },
        { href: "/orders", label: "Order Tracking" },
        { href: "/orders/complete", label: "Complete" },
        { href: "/orders/history", label: "History" },
    ]
  },
  { 
    href: "/inventory", 
    label: "Inventory", 
    icon: Warehouse,
    subItems: [
        { href: "/inventory/items", label: "Items" },
        { href: "/inventory/categories", label: "Categories" },
        { href: "/inventory/units", label: "Units" },
    ]
  },
  { href: "/reports", label: "Reports", icon: BarChart2 },
  { href: "/employees", label: "Employees", icon: Users },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        item.subItems ? (
          <Collapsible key={item.href} asChild defaultOpen={pathname.startsWith(item.href)}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  tooltip={item.label}
                  isActive={pathname.startsWith(item.href) && !item.subItems.some(si => si.href === pathname)}
                  className="justify-between"
                >
                  <div className="flex items-center gap-2">
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                  <ChevronDown className="h-4 w-4 transition-transform [&[data-state=open]]:rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.subItems.map(subItem => (
                    <SidebarMenuSubItem key={subItem.href}>
                      <SidebarMenuSubButton asChild isActive={pathname === subItem.href}>
                        <Link href={subItem.href}>
                          <span>{subItem.label}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ) : (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        )
      ))}
    </SidebarMenu>
  );
}
