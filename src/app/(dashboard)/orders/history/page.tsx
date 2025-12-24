'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function OrderHistoryPage() {
  return (
    <>
      <PageHeader
        title="Order History"
        description="Browse through past orders."
      />
      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
          <CardDescription>
            A searchable and filterable list of all past orders.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Order history coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
