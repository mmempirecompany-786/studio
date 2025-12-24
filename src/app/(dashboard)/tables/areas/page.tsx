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

export default function TableAreasPage() {
  return (
    <>
      <PageHeader
        title="Table Areas"
        description="Organize your tables by creating different areas like 'Patio', 'Main Dining', etc."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Area
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Areas</CardTitle>
          <CardDescription>
            A list of all seating areas in your restaurant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Area management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
