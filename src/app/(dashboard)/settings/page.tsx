

'use client';

import Link from 'next/link';
import {
  Cog,
  Mail,
  Printer,
  Bell,
  ListOrdered,
  FileText,
  CreditCard,
  MessageSquare,
  Shield,
  Speaker,
  ClipboardList,
  CookingPot,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

const settingsLinks = [
  {
    href: '/settings/general',
    title: 'General',
    description: "Manage general application settings.",
    icon: Cog,
  },
  {
    href: '/settings/email',
    title: 'Email',
    description: 'Manage email settings and templates.',
    icon: Mail,
  },
  {
    href: '/settings/printer',
    title: 'Printer',
    description: 'Manage printer configurations.',
    icon: Printer,
  },
  {
    href: '/settings/notifications',
    title: 'Notifications',
    description: 'Manage notification preferences.',
    icon: Bell,
  },
    {
    href: '/settings/voice',
    title: 'Voice',
    description: 'Manage voice notification settings.',
    icon: Speaker,
  },
  {
    href: '/settings/order-types',
    title: 'Order Types',
    description: 'Manage different types of orders.',
    icon: ListOrdered,
  },
  {
    href: '/settings/invoice',
    title: 'Invoice',
    description: 'Manage invoice configurations.',
    icon: FileText,
  },
  {
    href: '/settings/payment',
    title: 'Payment Gateway',
    description: 'Manage payment gateway integrations.',
    icon: CreditCard,
  },
  {
    href: '/settings/popups',
    title: 'Popups',
    description: 'Manage popups and their templates.',
    icon: MessageSquare,
  },
  {
    href: '/settings/security',
    title: 'Security',
    description: 'Manage security preferences.',
    icon: Shield,
  },
  {
    href: '/settings/kds',
    title: 'KDS Management',
    description: 'Manage kitchen display systems.',
    icon: CookingPot,
  },
];

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your restaurant application settings."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {settingsLinks.map((setting) => {
          const Icon = setting.icon;
          return (
            <Link key={setting.href} href={setting.href} className="group">
              <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-lg">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="grid gap-1">
                    <CardTitle>{setting.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{setting.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </>
  );
}
