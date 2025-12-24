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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export default function EmailSettingsPage() {
  return (
    <>
      <PageHeader
        title="Email Settings"
        description="Manage email settings and templates."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Email Configuration</CardTitle>
          <CardDescription>
            Configure your email provider for sending notifications.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="smtp-host">SMTP Host</Label>
            <Input id="smtp-host" placeholder="smtp.example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="smtp-port">SMTP Port</Label>
            <Input id="smtp-port" type="number" placeholder="587" />
          </div>
           <div className="space-y-2">
            <Label htmlFor="smtp-user">SMTP Username</Label>
            <Input id="smtp-user" placeholder="your-username" />
          </div>
           <div className="space-y-2">
            <Label htmlFor="smtp-pass">SMTP Password</Label>
            <Input id="smtp-pass" type="password" placeholder="••••••••••" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email-template">Order Confirmation Template</Label>
            <Textarea id="email-template" placeholder="Use {customerName} and {orderId} as placeholders." rows={5} />
          </div>
          <Button>Save Email Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
