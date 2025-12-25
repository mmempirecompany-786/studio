
'use client';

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
import type { Order } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { useAppData } from '@/lib/app-data';

export default function PendingPaymentsPage() {
    const { orders, setOrders } = useAppData();
    const { toast } = useToast();

    const handleStatusChange = (orderId: string, newStatus: Order['paymentStatus']) => {
        setOrders(prevOrders => {
            const orderToUpdate = prevOrders.find(o => o.id === orderId);
            if (orderToUpdate) {
                orderToUpdate.paymentStatus = newStatus;
            }
            return [...prevOrders];
        });
        
        toast({
            title: 'Payment Status Updated',
            description: `Order #${orderId.split('-')[1]} marked as ${newStatus}.`,
        });
    };

    const handleCancelOrder = (orderId: string) => {
        setOrders(prevOrders => {
            const orderToUpdate = prevOrders.find(o => o.id === orderId);
            if (orderToUpdate) {
                orderToUpdate.paymentStatus = 'Cancelled';
                orderToUpdate.status = 'Cancelled';
            }
            return [...prevOrders];
        });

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
                        <TableHead>Staff Name</TableHead>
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
                                <TableCell>{order.employeeName}</TableCell>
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
                            <TableCell colSpan={6} className="h-24 text-center">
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
