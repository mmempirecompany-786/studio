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
import { MoreHorizontal, QrCode } from 'lucide-react';
import { orders as allOrders, tables } from '@/lib/data';
import { OrderDate } from '../pending/order-date';
import QRCode from "react-qr-code";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const completedOrders = allOrders.filter(
  (order) => order.status === 'Delivered' || order.status === 'Cancelled'
);

const tableData = completedOrders.map(order => {
    const tableInfo = tables.find(t => t.id === order.tableId);
    return {
        ...order,
        orderId: order.id.split('-')[1],
        type: order.orderType,
        floor: tableInfo?.area ?? '-',
        table: tableInfo?.name ?? '-',
        customerPhone: '-', 
    }
})


export default function CompleteOrdersPage() {
  return (
    <>
      <PageHeader
        title="Completed Orders"
        description="View all completed orders for today."
      />
      <Card>
        <CardHeader>
          <CardTitle>Completed Orders</CardTitle>
          <CardDescription>
            A list of all completed and cancelled orders from today.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead>Total Amount</TableHead>
                <TableHead>Cashier</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>QR Code</TableHead>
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
                    <TableCell>{order.type}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                       <Badge
                        variant={
                          order.status === 'Cancelled' ? 'destructive' : 'default'
                        }
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                       <Badge variant={order.paymentStatus === 'Paid' ? 'default' : 'destructive'}>
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>${order.total.toFixed(2)}</TableCell>
                    <TableCell>
                        <div className="font-medium">{order.employeeName}</div>
                        <div className="text-xs text-muted-foreground capitalize">{order.employeeRole}</div>
                    </TableCell>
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
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={10} className="h-24 text-center">
                    No completed orders yet today.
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
