'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  BookOpen,
  ChevronDown,
  LayoutDashboard,
  ShoppingCart,
  Users,
  Warehouse,
  Table as TableIcon,
} from 'lucide-react';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useEffect, useState } from 'react';

const useHydrationSafeState = <T,>(
  initialState: T | (() => T)
): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [state, setState] = useState(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return [
    hydrated
      ? state
      : typeof initialState === 'function'
      ? (initialState as () => T)()
      : initialState,
    setState,
  ];
};

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  {
    href: '/orders',
    label: 'Orders',
    icon: ShoppingCart,
    subItems: [
      { href: '/orders', label: 'Order Tracking' },
      { href: '/orders/pending', label: 'Pending' },
      { href: '/orders/complete', label: 'Complete' },
      { href: '/orders/history', label: 'History' },
    ],
  },
  {
    href: '/menu',
    label: 'Menu',
    icon: BookOpen,
    subItems: [
      { href: '/menu/items', label: 'Items' },
      { href: '/menu/categories', label: 'Categories' },
      { href: '/menu/deals', label: 'Deals' },
      { href: '/menu/modifiers', label: 'Modifier Groups' },
    ],
  },
  {
    href: '/inventory',
    label: 'Inventory',
    icon: Warehouse,
    subItems: [
      { href: '/inventory/items', label: 'Items' },
      { href: '/inventory/categories', label: 'Categories' },
      { href: '/inventory/units', label: 'Units' },
    ],
  },
  {
    href: '/tables',
    label: 'Tables',
    icon: TableIcon,
    subItems: [
      { href: '/tables/areas', label: 'Areas' },
      { href: '/tables/tables', label: 'Tables' },
    ],
  },
  { href: '/reports', label: 'Reports', icon: BarChart2 },
  { href: '/employees', label: 'Employees', icon: Users },
];

export function SidebarNav() {
  const pathname = usePathname();
  const [openStates, setOpenStates] = useHydrationSafeState<
    Record<string, boolean>
  >(() => {
    const states: Record<string, boolean> = {};
    navItems.forEach((item) => {
      if (item.subItems) {
        states[item.href] = pathname.startsWith(item.href);
      }
    });
    return states;
  });

  useEffect(() => {
    const newOpenStates: Record<string, boolean> = {};
    let hasChanged = false;
    navItems.forEach((item) => {
      if (item.subItems) {
        const isOpen = pathname.startsWith(item.href);
        if ((openStates[item.href] || false) !== isOpen) {
          hasChanged = true;
        }
        newOpenStates[item.href] = isOpen;
      }
    });
    if (hasChanged) {
      setOpenStates(newOpenStates);
    }
  }, [pathname, setOpenStates, openStates]);

  return (
    <SidebarMenu>
      {navItems.map((item) =>
        item.subItems ? (
          <Collapsible
            key={item.href}
            asChild
            open={openStates[item.href] || false}
            onOpenChange={(isOpen) =>
              setOpenStates((prev) => ({ ...prev, [item.href]: isOpen }))
            }
          >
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
                  {item.subItems.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.href}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={pathname === subItem.href}
                      >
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
      )}
    </SidebarMenu>
  );
}
