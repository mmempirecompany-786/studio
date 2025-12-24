'use client';

import { MoreHorizontal, PlusCircle, QrCode } from 'lucide-react';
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
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const tables = [
    { id: 'T-01', name: 'Table 1', area: 'Main Dining Room', capacity: 4, status: 'Available' },
    { id: 'T-02', name: 'Table 2', area: 'Main Dining Room', capacity: 4, status: 'Occupied' },
    { id: 'T-03', name: 'Table 3', area: 'Main Dining Room', capacity: 2, status: 'Available' },
    { id: 'T-04', name: 'Patio 1', area: 'Patio', capacity: 6, status: 'Available' },
    { id: 'T-05', name: 'Patio 2', area: 'Patio', capacity: 4, status: 'Reserved' },
    { id: 'T-06', name: 'Bar Stool 1', area: 'Bar', capacity: 1, status: 'Occupied' },
]

export default function TablesPage() {
  return (
    <>
      <PageHeader
        title="Tables"
        description="Manage individual tables and assign them to areas."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Table
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>All Tables</CardTitle>
          <CardDescription>
            A list of all tables in your restaurant.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Table Name</TableHead>
                        <TableHead>Area</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>QR Code</TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tables.map(table => (
                        <TableRow key={table.id}>
                            <TableCell className="font-medium">{table.name}</TableCell>
                            <TableCell>{table.area}</TableCell>
                            <TableCell>{table.capacity}</TableCell>
                            <TableCell>
                                <Badge 
                                    variant={
                                        table.status === 'Available' ? 'default' : 
                                        table.status === 'Occupied' ? 'destructive' : 
                                        'secondary'
                                    }
                                    className={
                                        table.status === 'Available' ? 'bg-green-500' : ''
                                    }
                                >
                                    {table.status}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <QrCode className="h-5 w-5" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                      <DialogTitle>QR Code for {table.name}</DialogTitle>
                                    </DialogHeader>
                                    <div className="flex items-center justify-center p-4 bg-white">
                                      <QRCode value={table.id} size={256} />
                                    </div>
                                  </DialogContent>
                                </Dialog>
                            </TableCell>
                            <TableCell>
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
                                    <DropdownMenuItem>Change Status</DropdownMenuItem>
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
