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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const kitchens = [
    { id: 'k1', name: 'Main Kitchen', description: 'Primary kitchen for all main courses.' },
    { id: 'k2', name: 'Bar Station', description: 'Handles all beverage orders.' },
    { id: 'k3', name: 'Grill Station', description: 'Dedicated to grilled items.' },
];

export default function KitchenListPage() {
  return (
    <>
      <PageHeader
        title="Kitchens"
        description="Manage all kitchen stations."
        backHref="/settings/kds"
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Kitchen
        </Button>
      </PageHeader>
        <Card>
            <CardHeader>
                <CardTitle>Kitchen Stations</CardTitle>
                <CardDescription>
                    A list of all kitchen display stations in your restaurant.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Kitchen Name</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {kitchens.map(kitchen => (
                            <TableRow key={kitchen.id}>
                                <TableCell className="font-medium">{kitchen.name}</TableCell>
                                <TableCell>{kitchen.description}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                aria-haspopup="true"
                                                size="icon"
                                                variant="ghost"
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
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </>
  );
}
