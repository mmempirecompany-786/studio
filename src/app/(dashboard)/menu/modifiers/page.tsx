'use client';

import { ChevronDown, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { PageHeader } from '@/components/page-header';

export default function MenuModifiersPage() {
  return (
    <>
      <PageHeader
        title="Modifier Groups"
        description="Manage item customizations and add-ons."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Add to menu</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Add Item</DropdownMenuItem>
            <DropdownMenuItem>Add Category</DropdownMenuItem>
            <DropdownMenuItem>Add Deal</DropdownMenuItem>
            <DropdownMenuItem>Add Modifier Group</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Modifier Groups</CardTitle>
          <CardDescription>
            A list of all modifier groups.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">
              Modifier group management coming soon.
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
