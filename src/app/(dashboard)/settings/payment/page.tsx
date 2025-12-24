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
import { Switch } from '@/components/ui/switch';

export default function PaymentGatewayPage() {
  return (
    <>
      <PageHeader
        title="Payment Gateway"
        description="Manage payment integrations."
        backHref="/settings"
      />
      <Card>
        <CardHeader>
          <CardTitle>Connect Payment Provider</CardTitle>
          <CardDescription>
            Integrate with Stripe to accept online payments.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="stripe-pk">Stripe Publishable Key</Label>
            <Input id="stripe-pk" placeholder="pk_test_..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stripe-sk">Stripe Secret Key</Label>
            <Input id="stripe-sk" type="password" placeholder="sk_test_••••••••••" />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="enable-stripe" defaultChecked />
            <Label htmlFor="enable-stripe">Enable Stripe Payments</Label>
          </div>
          <Button>Save Payment Settings</Button>
        </CardContent>
      </Card>
    </>
  );
}
