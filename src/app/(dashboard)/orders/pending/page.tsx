'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PendingOrdersPage() {
  return (
    <>
      <PageHeader
        title="Pending Orders"
        description="View orders awaiting kitchen confirmation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Pending Orders</CardTitle>
          <CardDescription>
            A list of all orders awaiting confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              No pending orders right now.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
