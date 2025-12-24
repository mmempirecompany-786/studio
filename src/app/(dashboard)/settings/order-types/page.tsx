'use client';

import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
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

const orderTypes = [
    { id: '1', name: 'Dine-In', description: 'Orders for customers dining in the restaurant.' },
    { id: '2', name: 'Takeaway', description: 'Orders for customers to pick up.' },
    { id: '3', name: 'Delivery', description: 'Orders to be delivered to the customer.' },
];

export default function OrderTypesPage() {
  return (
    <>
      <PageHeader
        title="Order Types"
        description="Manage different types of orders like Dine-In, Takeaway, or Delivery."
        backHref="/settings"
      >
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Order Type
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Manage Order Types</CardTitle>
          <CardDescription>
            Define the types of orders your restaurant accepts.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead><span className="sr-only">Actions</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orderTypes.map(type => (
                        <TableRow key={type.id}>
                            <TableCell className="font-medium">{type.name}</TableCell>
                            <TableCell>{type.description}</TableCell>
                            <TableCell className='text-right'>
                                 <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button size="icon" variant="ghost">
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
