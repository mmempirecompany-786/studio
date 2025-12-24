
'use client';

import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { tables } from '@/lib/data';

export default function FloorsPage() {
  const floors = [...new Set(tables.map(table => table.area))];

  return (
    <>
      <PageHeader
        title="Floors"
        description="Manage the floors in your restaurant."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Floor
        </Button>
      </PageHeader>
        <Card>
            <CardHeader>
                <CardTitle>Floors</CardTitle>
                <CardDescription>
                    A list of all floors in your restaurant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className='flex flex-wrap gap-4'>
                    {floors.map(floor => (
                        <div key={floor} className='flex items-center gap-2 rounded-lg border bg-card text-card-foreground p-3 shadow-sm'>
                            <span className='font-medium'>{floor}</span>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        aria-haspopup="true"
                                        size="icon"
                                        variant="ghost"
                                        className="h-6 w-6"
                                    >
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    </>
  );
}
