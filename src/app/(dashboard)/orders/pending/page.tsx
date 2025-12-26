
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, QrCode } from 'lucide-react';
import { OrderDate } from './order-date';
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useAppData } from '@/lib/app-data';
import type { Order } from '@/types';
import { useToast } from '@/hooks/use-toast';


export default function PendingOrdersPage() {
  const { orders, setOrders, tables } = useAppData();
  const { toast } = useToast();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const pendingOrders = orders.filter(
    (order) => order.status === 'New' || order.status === 'In Progress'
  );

  const handleRejectClick = (order: Order) => {
    setSelectedOrder(order);
    setIsAlertOpen(true);
  };

  const handleConfirmReject = () => {
    if (selectedOrder) {
      setOrders(prevOrders => 
        prevOrders.map(o => 
          o.id === selectedOrder.id ? { ...o, status: 'Cancelled', paymentStatus: 'Cancelled' } : o
        )
      );
      toast({
        title: 'Order Rejected',
        description: `Order #${selectedOrder.token} has been cancelled.`,
        variant: 'destructive',
      });
    }
    setIsAlertOpen(false);
    setSelectedOrder(null);
  };


  const tableData = pendingOrders.map(order => {
    const tableInfo = tables.find(t => t.id === order.tableId);
    return {
        ...order,
        type: order.orderType,
        floor: tableInfo?.area ?? '-',
        table: tableInfo?.name ?? '-',
        customerPhone: '-', // Not available in current data
    }
  })


  return (
    <>
      <PageHeader
        title="Pending"
        description="View orders awaiting kitchen confirmation."
      />
      <Card>
        <CardHeader>
          <CardTitle>Pending Orders</CardTitle>
          <CardDescription>
            A list of all orders awaiting confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Staff</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Floor</TableHead>
                <TableHead>Table</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>QR</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.length > 0 ? (
                tableData.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.orderId}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                        <div className="font-medium capitalize">{order.employeeRole}: {order.employeeName}</div>
                    </TableCell>
                    <TableCell>{order.type}</TableCell>
                    <TableCell>{order.floor}</TableCell>
                    <TableCell>{order.table}</TableCell>
                    <TableCell>
                      <Badge variant={order.status === 'New' ? 'destructive' : 'secondary'}>{order.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={order.paymentStatus === 'Paid' ? 'default' : 'secondary'}>
                          {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>${order.total.toFixed(2)}</TableCell>
                    <TableCell>
                        <OrderDate date={order.createdAt} />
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
                              <DialogTitle>Order Token for #{order.orderId}</DialogTitle>
                            </DialogHeader>
                            <div className="flex items-center justify-center p-4 bg-white">
                              <QRCode value={order.id} size={256} />
                            </div>
                          </DialogContent>
                        </Dialog>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Update Status</DropdownMenuItem>
                           <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleRejectClick(order)}
                          >
                            Reject Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={12} className="h-24 text-center">
                    No pending orders right now.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently cancel the order
              for &quot;{selectedOrder?.customerName}&quot;.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSelectedOrder(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReject}>
              Confirm Reject
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
