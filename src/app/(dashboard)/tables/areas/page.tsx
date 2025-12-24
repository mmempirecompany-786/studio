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

const areas = [
  { id: 'AREA-01', name: 'Main Dining Room', description: 'The central seating area of the restaurant.' },
  { id: 'AREA-02', name: 'Patio', description: 'Outdoor seating with a view.' },
  { id: 'AREA-03', name: 'Bar', description: 'Seating near the bar area.' },
];

export default function TableAreasPage() {
  return (
    <>
      <PageHeader
        title="Table Areas"
        description="Organize your tables by creating different areas like 'Patio', 'Main Dining', etc."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Floor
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
          <div className="space-y-4">
            {areas.map((area) => (
              <div key={area.id} className="rounded-lg border bg-card text-card-foreground shadow-sm p-4">
                <h3 className="font-semibold">{area.name}</h3>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
