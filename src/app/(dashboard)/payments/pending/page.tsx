'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';
import { orders as allOrders } from '@/lib/data';
import type { Order } from '@/types';
import { useToast } from '@/hooks/use-toast';

export default function PendingPaymentsPage() {
    const [orders, setOrders] = useState<Order[]>(allOrders);
    const { toast } = useToast();

    const handleStatusChange = (orderId: string, newStatus: Order['paymentStatus']) => {
        setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, paymentStatus: newStatus } : o));
        toast({
            title: 'Payment Status Updated',
            description: `Order #${orderId.split('-')[1]} marked as ${newStatus}.`,
        });
    };

    const handleCancelOrder = (orderId: string) => {
        setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, status: 'Cancelled', paymentStatus: 'Cancelled' } : o));
        toast({
            variant: 'destructive',
            title: 'Order Cancelled',
            description: `Order #${orderId.split('-')[1]} has been cancelled.`,
        });
    };

    const unpaidOrders = orders.filter(o => o.paymentStatus === 'Unpaid' && o.status !== 'Cancelled');

  return (
    <>
      <PageHeader
        title="Pending Payments"
        description="View all payments awaiting confirmation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Pending Payments</CardTitle>
          <CardDescription>
            A list of all payments awaiting confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Total Amount</TableHead>
                        <TableHead>Payment Status</TableHead>
                        <TableHead>
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {unpaidOrders.length > 0 ? (
                        unpaidOrders.map(order => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id.split('-')[1]}</TableCell>
                                <TableCell>{order.customerName}</TableCell>
                                <TableCell>${order.total.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant="destructive">
                                        {order.paymentStatus}
                                    </Badge>
                                </TableCell>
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
                                            <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'Paid')}>
                                                Mark as Paid
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleCancelOrder(order.id)} className="text-destructive">
                                                Cancel Order
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center">
                                No pending payments right now.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
    </>
  );
}
