'use client';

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

export default function NotificationSettingsPage() {
  return (
    <>
      <PageHeader
        title="Notification Settings"
        description="Manage when and how you get notifications."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>
            Choose which notifications you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-md font-medium">Order Alerts</h3>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div className='space-y-0.5'>
                    <Label htmlFor="new-order-email" className="font-medium">New Order Email</Label>
                    <p className='text-sm text-muted-foreground'>Receive an email for every new order placed.</p>
                </div>
                <Switch id="new-order-email" defaultChecked />
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div className='space-y-0.5'>
                    <Label htmlFor="low-stock-alert" className="font-medium">Low Stock Alert</Label>
                    <p className='text-sm text-muted-foreground'>Get notified when inventory stock is running low.</p>
                </div>
                <Switch id="low-stock-alert" />
            </div>
          </div>
          <Button>Save Preferences</Button>
        </CardContent>
      </Card>
    </>
  );
}
