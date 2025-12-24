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
    { id: '1', name: 'Dine-In', description: 'For customers dining in the restaurant.' },
    { id: '2', name: 'Takeaway', description: 'For customers picking up their orders.' },
    { id: '3', name: 'Delivery', description: 'For orders delivered to the customer.' },
];

export default function OrderTypesPage() {
  return (
    <>
      <PageHeader
        title="Order Types"
        description="Manage order types like Dine-In or Delivery."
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
            Define the types of orders your restaurant handles.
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
                            <TableCell className="text-muted-foreground">{type.description}</TableCell>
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
