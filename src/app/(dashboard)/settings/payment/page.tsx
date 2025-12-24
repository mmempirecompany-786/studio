'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PaymentGatewayPage() {
  return (
    <>
      <PageHeader
        title="Payment Gateway"
        description="Manage payment gateway integrations."
      />
      <Card>
        <CardHeader>
          <CardTitle>Payment Gateway</CardTitle>
          <CardDescription>
            Connect and configure payment providers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Payment gateway interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
