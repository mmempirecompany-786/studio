'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function OrderTypesPage() {
  return (
    <>
      <PageHeader
        title="Order Types"
        description="Manage different types of orders."
      />
      <Card>
        <CardHeader>
          <CardTitle>Order Types</CardTitle>
          <CardDescription>
            Define order types like Dine-In, Takeaway, or Delivery.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Order types interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
