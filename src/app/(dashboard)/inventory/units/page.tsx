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

export default function InventoryUnitsPage() {
  return (
    <>
      <PageHeader
        title="Inventory Units"
        description="Manage the units of measurement for your inventory items."
      >
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Unit
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Units of Measurement</CardTitle>
          <CardDescription>
            A list of all units used for inventory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Inventory unit management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
