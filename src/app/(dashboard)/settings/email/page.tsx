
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
import { Separator } from '@/components/ui/separator';

export default function EmailSettingsPage() {
  return (
    <>
      <PageHeader
        title="Email Settings"
        description="Manage email settings and templates."
        backHref="/settings"
      />
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Email Configuration</CardTitle>
            <CardDescription>
              Configure your email provider for sending notifications.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            </div>
            <Button>Save SMTP Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Email Templates</CardTitle>
            <CardDescription>
              Customize the emails sent to your customers. Use variables like {'{customerName}'} and {'{orderId}'}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email-template-confirmation">Order Confirmation Template</Label>
              <Textarea id="email-template-confirmation" placeholder="Hi {customerName}, your order #{orderId} has been confirmed." rows={4} />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="email-template-pickup">Order Ready for Pickup Template</Label>
              <Textarea id="email-template-pickup" placeholder="Hi {customerName}, your order #{orderId} is ready for pickup!" rows={4} />
            </div>

            <Separator />
            
            <div className="space-y-2">
              <Label htmlFor="email-template-delivery">Order Out for Delivery Template</Label>
              <Textarea id="email-template-delivery" placeholder="Great news, {customerName}! Your order #{orderId} is on its way." rows={4} />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="email-template-delivered">Order Delivered Template</Label>
              <Textarea id="email-template-delivered" placeholder="Hi {customerName}, your order #{orderId} has been delivered. Enjoy!" rows={4} />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="email-template-cancelled">Order Cancelled Template</Label>
              <Textarea id="email-template-cancelled" placeholder="Hi {customerName}, your order #{orderId} has been cancelled." rows={4} />
            </div>
            
            <Button>Save Email Templates</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
