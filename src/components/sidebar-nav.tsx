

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
  Grid,
  ClipboardList,
  Wallet,
  CreditCard,
  CookingPot,
  LayoutTemplate,
  FileText,
  DollarSign,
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
import { useEffect, useState } from 'react';

export const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/pos', label: 'POS', icon: Grid },
  { href: '/kds', label: 'KDS', icon: CookingPot },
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
    href: '/tables',
    label: 'Area/Table',
    icon: Tablet,
    subItems: [
      { href: '/tables/floors', label: 'Floors' },
      { href: '/tables/tables', label: 'Tables' },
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
    href: '/payments',
    label: 'Payments',
    icon: CreditCard,
    subItems: [
      { href: '/payments/pending', label: 'Pending Payments' },
      { href: '/payments/completed', label: 'Completed Payments' },
      { href: '/invoice/create', label: 'Create Invoice' },
    ],
  },
  { href: '/reports', label: 'Summary Reports', icon: BarChart2 },
  {
    href: '/employees',
    label: 'Staff Management',
    icon: Users,
    subItems: [
      { href: '/employees/list', label: 'All Staff' },
      { href: '/employees/attendance', label: 'Attendance' },
      { href: '/employees/roles', label: 'Roles' },
      { href: '/employees/payroll', label: 'Payroll' },
    ],
  },
  {
    href: '/customers',
    label: 'Customers',
    icon: Users,
    subItems: [
      { href: '/customers/list', label: 'All Customers' },
    ]
  },
  { href: '/wallet', label: 'Wallet', icon: Wallet },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
    subItems: [
        { href: '/settings/general', label: 'General' },
        { href: '/settings/email', label: 'Email' },
        { href: '/settings/printer', label: 'Printer' },
        { href: '/settings/notifications', label: 'Notifications' },
        { href: '/settings/voice', label: 'Voice' },
        { href: '/settings/order-types', label: 'Order Types' },
        { href: '/settings/invoice', label: 'Invoice' },
        { href: '/settings/payment', label: 'Payment Gateway' },
        { href: '/settings/popups', label: 'Popups' },
        { href: '/settings/security', label: 'Security' },
        { href: '/settings/kds', label: 'KDS Management'},
    ]
  },
   { href: '/landing', label: 'Landing Page', icon: LayoutTemplate },
];

export function SidebarNav() {
  const pathname = usePathname();
  const [openParents, setOpenParents] = useState<Record<string, boolean>>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const isLinkActive = (href: string, isParent = false) => {
    if (!isClient) return false;
    if (isParent) {
       if (href === '/') return pathname === '/';
       return pathname.startsWith(`${href}/`) || pathname === href;
    }
    return pathname === href;
  };

  useEffect(() => {
    if (isClient) {
      const newOpenParents: Record<string, boolean> = {};
      navItems.forEach((item) => {
        if (item.subItems) {
            const isActive = isLinkActive(item.href, true);
            newOpenParents[item.href] = isActive;
        }
      });
      setOpenParents(newOpenParents);
    }
  }, [pathname, isClient]);

  const handleCollapsibleChange = (href: string, isOpen: boolean) => {
    setOpenParents(prev => ({ ...prev, [href]: isOpen }));
  };

  if (!isClient) {
      return null;
  }

  return (
    <SidebarMenu>
      {navItems.map((item, index) => {
        const isParentActive = isClient ? isLinkActive(item.href, true) : false;

        return item.subItems ? (
          <Collapsible
            key={`${item.href}-${index}`}
            asChild
            open={openParents[item.href] ?? false}
            onOpenChange={(isOpen) => handleCollapsibleChange(item.href, isOpen)}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  tooltip={item.label}
                  isActive={isParentActive}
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
                    <SidebarMenuItem key={subItem.href}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={isClient ? isLinkActive(subItem.href) : false}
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
          <SidebarMenuItem key={`${item.href}-${index}`}>
            <SidebarMenuButton
              asChild
              isActive={isClient ? isLinkActive(item.href) : false}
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
