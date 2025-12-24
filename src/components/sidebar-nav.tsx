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
  Tablet,
  Printer,
  Settings,
} from 'lucide-react';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useEffect, useState, useId } from 'react';

const useHydrationSafeState = <T,>(
  initialState: T | (() => T)
): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState(initialState);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const safeSetState = (value: React.SetStateAction<T>) => {
    if (hydrated) {
      setState(value);
    }
  };
  
  if (typeof window === 'undefined') {
    const safeInitialState = initialState instanceof Function ? initialState() : initialState;
    return [safeInitialState, () => {}];
  }

  return [state as T, safeSetState as React.Dispatch<React.SetStateAction<T>>];
};

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/pos', label: 'POS', icon: Printer },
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
    href: '/tables',
    label: 'Area/Table',
    icon: Tablet,
    subItems: [
      { href: '/tables/floors', label: 'Floors' },
      { href: '/tables/tables', label: 'Tables' },
    ],
  },
  { href: '/reports', label: 'Reports', icon: BarChart2 },
  {
    href: '/employees',
    label: 'Staff Management',
    icon: Users,
    subItems: [
      { href: '/employees/list', label: 'All Staff' },
      { href: '/employees/attendance', label: 'Attendance' },
      { href: '/employees/attendance-method', label: 'Attendance Method' },
    ],
  },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();
  const uniqueId = useId();

  const [openStates, setOpenStates] = useHydrationSafeState<
    Record<string, boolean>
  >(() => {
    const states: Record<string, boolean> = {};
    navItems.forEach((item) => {
      if (item.subItems) {
        const isSubItemActive = item.subItems.some((sub) =>
          pathname.startsWith(sub.href)
        );
        states[item.href] = isSubItemActive;
      }
    });
    return states;
  });

  useEffect(() => {
    const newOpenStates: Record<string, boolean> = {};
    let hasChanged = false;
    navItems.forEach((item) => {
      if (item.subItems) {
        const isSubItemActive = item.subItems.some((sub) =>
          pathname.startsWith(sub.href)
        );
        newOpenStates[item.href] = isSubItemActive;
        if ((openStates[item.href] || false) !== isSubItemActive) {
          hasChanged = true;
        }
      }
    });

    if (hasChanged) {
        setOpenStates(newOpenStates);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <SidebarMenu>
      {navItems.map((item, index) => {
        const key = `${uniqueId}-${index}`;
        return item.subItems ? (
          <Collapsible
            key={key}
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
                  isActive={
                    pathname.startsWith(item.href) &&
                    !item.subItems.some((si) => si.href === pathname)
                  }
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
                  {item.subItems.map((subItem, subIndex) => (
                    <SidebarMenuItem key={`${key}-${subIndex}`}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={pathname === subItem.href}
                      >
                        <Link href={subItem.href}>
                          <span>{subItem.label}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ) : (
          <SidebarMenuItem key={key}>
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
        );
      })}
    </SidebarMenu>
  );
}
