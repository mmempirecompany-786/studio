'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CompletedPaymentsPage() {
  return (
    <>
      <PageHeader
        title="Completed Payments"
        description="View all completed payments."
      />
      <Card>
        <CardHeader>
          <CardTitle>Completed Payments</CardTitle>
          <CardDescription>
            A list of all completed payments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              No completed payments yet.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
