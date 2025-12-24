
'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function POSPage() {
  return (
    <>
      <PageHeader
        title="Point of Sale"
        description="Create and manage customer orders."
      />
      <Card>
        <CardHeader>
          <CardTitle>POS Interface</CardTitle>
          <CardDescription>
            This is where the point of sale system will be.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Point of Sale interface coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
