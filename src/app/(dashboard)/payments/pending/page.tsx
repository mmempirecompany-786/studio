'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PendingPaymentsPage() {
  return (
    <>
      <PageHeader
        title="Pending Payments"
        description="View all payments awaiting confirmation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Pending Payments</CardTitle>
          <CardDescription>
            A list of all payments awaiting confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              No pending payments right now.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
