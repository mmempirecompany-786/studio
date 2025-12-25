
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
  } from '@/components/ui/dropdown-menu';
import KDSPage from '../../kds/page';
import { ChevronDown } from 'lucide-react';

export default function KDSSettingsPage() {

  return (
    <>
      <PageHeader
        title="KDS Settings"
        description="Configure your Kitchen Display System."
        backHref="/settings"
      >
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">
                    KDS Screens
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Kitchen Displays</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/kds">Main Kitchen</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Bar Station</DropdownMenuItem>
                <DropdownMenuItem>Grill Station</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Display & Order Settings</CardTitle>
              <CardDescription>
                Customize how orders appear on the KDS.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="show-timers" className="font-medium">Show Order Timers</Label>
                        <p className='text-sm text-muted-foreground'>Display how long each order has been active.</p>
                    </div>
                    <Switch id="show-timers" defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="group-items" className="font-medium">Group Similar Items</Label>
                        <p className='text-sm text-muted-foreground'>Combine identical items from different orders.</p>
                    </div>
                    <Switch id="group-items" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sort-order">Default Sort Order</Label>
                    <Select defaultValue="newest">
                        <SelectTrigger id="sort-order" className="max-w-xs">
                            <SelectValue placeholder="Select order" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              <Button>Save KDS Settings</Button>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>KDS Preview</CardTitle>
                    <CardDescription>A live preview of the kitchen display.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className='-m-6 -mt-0 h-[calc(100vh-22rem)] overflow-hidden rounded-lg'>
                      <div className='h-full scale-[.65] origin-top-left'>
                         <KDSPage />
                      </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
