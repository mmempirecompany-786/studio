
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

export default function MenuModifiersPage() {
  return (
    <>
      <PageHeader
        title="Modifier Groups"
        description="Manage item customizations."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Modifier Group
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Modifier Groups</CardTitle>
          <CardDescription>
            A list of all modifier groups for item add-ons.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Modifier management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
