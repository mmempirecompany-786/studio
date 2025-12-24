'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CompleteOrdersPage() {
  return (
    <>
      <PageHeader
        title="Completed Orders"
        description="View all completed orders for today."
      />
      <Card>
        <CardHeader>
          <CardTitle>Completed Orders</CardTitle>
          <CardDescription>
            A list of all completed orders from today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              No completed orders yet today.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
