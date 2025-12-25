'use client';

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { orders as initialOrders } from '@/lib/data';
import type { Order, OrderItem as OrderItemType } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from "react-qr-code";
import { QrCode } from 'lucide-react';

const kitchens = [
    { id: 'all', name: 'All Kitchens' },
    { id: 'k1', name: 'Main Kitchen' },
    { id: 'k2', name: 'Bar Station' },
    { id: 'k3', name: 'Grill Station' },
];

const OrderItemView = ({ menuItem, quantity }: OrderItemType) => (
  <div className="flex justify-between items-center text-sm">
    <span className="truncate pr-2">{menuItem.name}</span>
    <span className="font-bold">x{quantity}</span>
  </div>
);

const OrderCard = ({ order, onUpdateStatus }: { order: Order; onUpdateStatus: (id: string, status: Order['status']) => void; }) => {
  const getNextStatus = (currentStatus: Order['status']): Order['status'] | null => {
    switch (currentStatus) {
      case 'New': return 'In Progress';
      case 'In Progress': return 'Ready';
      default: return null;
    }
  };

  const nextStatus = getNextStatus(order.status);
  
  const handleUpdateClick = () => {
    if (nextStatus) {
      onUpdateStatus(order.id, nextStatus);
    }
  };

  const handleCancelClick = () => {
    onUpdateStatus(order.id, 'Cancelled');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-center text-lg">
          <span>Order #{order.token}</span>
           <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                    <QrCode className="h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Order Token for #{order.token}</DialogTitle>
                </DialogHeader>
                <div className="flex items-center justify-center p-4 bg-white">
                  <QRCode value={order.id} size={256} />
                </div>
              </DialogContent>
            </Dialog>
        </CardTitle>
        <div className="flex justify-between text-sm">
          <CardDescription>{order.customerName}</CardDescription>
          {order.employeeName && <CardDescription>By: {order.employeeName}</CardDescription>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <OrderItemView key={`${item.menuItem.id}-${index}`} {...item} />
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
         {nextStatus && (
            <Button size="sm" className="w-full" onClick={handleUpdateClick}>
                Update to {nextStatus}
            </Button>
         )}
         <Button size="sm" variant="outline" className="w-full" onClick={handleCancelClick}>Cancel</Button>
      </CardFooter>
    </Card>
  );
};

export default function KDSPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedKitchen, setSelectedKitchen] = useState('all');

  useEffect(() => {
    // Load orders on client-side to prevent hydration mismatch on dates and status changes
    setOrders(initialOrders.filter(o => o.status === 'New' || o.status === 'In Progress'));
  }, []);

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        // Find the order being updated in the original `initialOrders` array
        const orderToUpdate = initialOrders.find(o => o.id === orderId);
        if (orderToUpdate) {
            orderToUpdate.status = newStatus;
        }

        // Return the filtered list for the UI state
        return prevOrders.filter(o => o.id !== orderId);
    });
  };
  
  const filteredOrders = orders.filter(o => {
      if (selectedKitchen === 'all') return true;
      return o.items.some(i => i.menuItem.kitchenId === selectedKitchen);
  })

  const newOrders = filteredOrders.filter(o => o.status === 'New');
  const inProgressOrders = filteredOrders.filter(o => o.status === 'In Progress');

  return (
    <>
      <PageHeader
        title="Kitchen Display System"
        description="Live view of incoming orders for kitchen staff."
      >
        <Select value={selectedKitchen} onValueChange={setSelectedKitchen}>
            <SelectTrigger className='w-[180px]'>
                <SelectValue placeholder="Select Kitchen" />
            </SelectTrigger>
            <SelectContent>
                {kitchens.map(kitchen => (
                    <SelectItem key={kitchen.id} value={kitchen.id}>{kitchen.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </PageHeader>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
            <h2 className="text-xl font-bold">New Orders</h2>
            {newOrders.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
                    {newOrders.map(order => (
                        <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                    ))}
                </div>
            ) : (
                <Card className="flex flex-col items-center justify-center h-64 border-dashed">
                    <CardContent className="text-center">
                        <p className="text-muted-foreground">No new orders.</p>
                    </CardContent>
                </Card>
            )}
        </div>
        <div className="space-y-4">
            <h2 className="text-xl font-bold">In Progress</h2>
            {inProgressOrders.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
                    {inProgressOrders.map(order => (
                        <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                    ))}
                </div>
            ) : (
                <Card className="flex flex-col items-center justify-center h-64 border-dashed">
                    <CardContent className="text-center">
                        <p className="text-muted-foreground">No orders in progress.</p>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </>
  );
}
