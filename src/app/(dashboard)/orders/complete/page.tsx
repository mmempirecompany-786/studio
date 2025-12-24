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
        description="View all completed orders for the day."
      />
      <Card>
        <CardHeader>
          <CardTitle>Completed Orders</CardTitle>
          <CardDescription>
            A list of all completed orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Completed order management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
