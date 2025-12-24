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

export default function InventoryCategoriesPage() {
  return (
    <>
      <PageHeader
        title="Inventory Categories"
        description="Group your inventory items into categories."
      >
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Category
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Inventory Categories</CardTitle>
          <CardDescription>
            A list of all your inventory categories.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Inventory category management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
