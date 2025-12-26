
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
import type { Order } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { OrderDate } from '../../../(dashboard)/orders/pending/order-date';
import { useAppData } from '@/lib/app-data';

export default function CompletedPaymentsPage() {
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
    
    const completedPayments = orders.filter(o => o.paymentStatus === 'Paid' || o.paymentStatus === 'Cancelled');

  return (
    <>
      <PageHeader
        title="Completed Payments"
        description="View all completed and cancelled payments."
      />
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            A list of all completed and cancelled payments.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Staff</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total Amount</TableHead>
                        <TableHead>Payment Status</TableHead>
                        <TableHead className="text-right">
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {completedPayments.length > 0 ? (
                        completedPayments.map(order => (
                            <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.orderId}</TableCell>
                                <TableCell>{order.customerName}</TableCell>
                                <TableCell>
                                    <div className="font-medium capitalize">{order.employeeRole}: {order.employeeName}</div>
                                </TableCell>
                                <TableCell><OrderDate date={order.createdAt} /></TableCell>
                                <TableCell>${order.total.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant={order.paymentStatus === 'Paid' ? 'default' : 'destructive'}>
                                        {order.paymentStatus}
                                    </Badge>
                                </TableCell>
                                <TableCell className='text-right'>
                                    {order.paymentStatus === 'Paid' && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem onClick={() => handleStatusChange(order.id, 'Unpaid')}>
                                                    Mark as Unpaid
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    Refund
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                         <TableRow>
                            <TableCell colSpan={7} className="h-24 text-center">
                                No completed payments yet.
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

  