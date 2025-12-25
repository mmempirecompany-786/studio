
'use client';

import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';

export default function MenuDealsPage() {
  return (
    <>
      <PageHeader
        title="Deals"
        description="Create and manage special deals."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Deal
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Special Deals</CardTitle>
          <CardDescription>
            A list of all current deals and promotions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Deal management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
