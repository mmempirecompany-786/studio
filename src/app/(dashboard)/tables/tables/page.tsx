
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
import { tables, orders } from '@/lib/data';

export default function TablesPage() {
  const activeOrderTableIds = new Set(
    orders
      .filter(order => order.status !== 'Delivered' && order.status !== 'Cancelled' && order.tableId)
      .map(order => order.tableId)
  );

  return (
    <>
      <PageHeader
        title="Tables"
        description="Manage tables and assign them to floors."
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
                        <TableHead>Table</TableHead>
                        <TableHead>Floor</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>QR Code</TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tables.map(table => {
                        const isOccupied = activeOrderTableIds.has(table.id);
                        const status = isOccupied ? 'Occupied' : table.status;
                        
                        return (
                        <TableRow key={table.id}>
                            <TableCell className="font-medium">{table.name}</TableCell>
                            <TableCell>{table.area}</TableCell>
                            <TableCell>{table.capacity}</TableCell>
                            <TableCell>
                                <Badge 
                                    variant={
                                        status === 'Available' ? 'default' : 
                                        status === 'Occupied' ? 'destructive' : 
                                        'secondary'
                                    }
                                    className={cn(
                                        status === 'Available' && 'bg-green-500 hover:bg-green-600',
                                        'capitalize'
                                    )}
                                >
                                    {status}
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
                    )})}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
