'use client';

import { useState, useEffect } from 'react';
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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { orders as allOrders } from '@/lib/data';
import type { Order } from '@/types';
import { useToast } from '@/hooks/use-toast';

export default function PendingPaymentsPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        // Load on client to get latest status from mock data
        setOrders(allOrders);
    }, []);

    const handleStatusChange = (orderId: string, newStatus: Order['paymentStatus']) => {
        // Update the master data so other pages reflect the change.
        const orderToUpdate = allOrders.find(o => o.id === orderId);
        if (orderToUpdate) {
            orderToUpdate.paymentStatus = newStatus;
        }

        setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, paymentStatus: newStatus } : o));
        
        toast({
            title: 'Payment Status Updated',
            description: `Order #${orderId.split('-')[1]} marked as ${newStatus}.`,
        });
    };

    const handleCancelOrder = (orderId: string) => {
        // Update the master data so other pages reflect the change.
        const orderToUpdate = allOrders.find(o => o.id === orderId);
        if (orderToUpdate) {
            orderToUpdate.paymentStatus = 'Cancelled';
            orderToUpdate.status = 'Cancelled';
        }
        
        setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, paymentStatus: 'Cancelled', status: 'Cancelled' } : o));

        toast({
            variant: 'destructive',
            title: 'Order Cancelled',
            description: `Order #${orderId.split('-')[1]} payment has been cancelled.`,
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
                        <TableHead className="text-right">Actions</TableHead>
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
                                <TableCell className='text-right space-x-2'>
                                    <Button size="sm" onClick={() => handleStatusChange(order.id, 'Paid')}>
                                        Paid
                                    </Button>
                                    <Button size="sm" variant="destructive" onClick={() => handleCancelOrder(order.id)}>
                                        Cancel
                                    </Button>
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
