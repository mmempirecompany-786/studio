
'use client';

import { useState } from 'react';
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
import type { Order, OrderItem as OrderItemType } from '@/types';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from "react-qr-code";
import { QrCode, ChefHat } from 'lucide-react';
import { useAppData } from '@/lib/app-data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const kitchens = [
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
  const { orders, setOrders } = useAppData();
  const [selectedKitchen, setSelectedKitchen] = useState(kitchens[0].id);

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        const orderToUpdate = prevOrders.find(o => o.id === orderId);
        if (orderToUpdate) {
            orderToUpdate.status = newStatus;
        }
        return [...prevOrders];
    });
  };

  const kitchenOrders = orders.filter(o => 
    (o.status === 'New' || o.status === 'In Progress') &&
    o.items.some(i => i.menuItem.kitchenId === selectedKitchen)
  );
  const newOrders = kitchenOrders.filter(o => o.status === 'New');
  const inProgressOrders = kitchenOrders.filter(o => o.status === 'In Progress');

  return (
    <div className="flex flex-col h-[calc(100vh-60px)]">
      <PageHeader
        title="Kitchen Display System"
        description="Live view of incoming orders for kitchen staff."
      />
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 flex-1 -mt-8 overflow-hidden">
        <aside className="hidden md:flex flex-col gap-4 border-r pr-4">
            <h2 className="text-lg font-semibold tracking-tight">Kitchens</h2>
            <div className="flex flex-col gap-2">
                {kitchens.map(kitchen => (
                    <Button 
                        key={kitchen.id}
                        variant={selectedKitchen === kitchen.id ? 'secondary' : 'ghost'}
                        className="justify-start"
                        onClick={() => setSelectedKitchen(kitchen.id)}
                    >
                       <ChefHat className="mr-2 h-4 w-4" />
                       {kitchen.name}
                    </Button>
                ))}
            </div>
        </aside>
        
        <main className="overflow-hidden">
           <ScrollArea className="h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 pr-0">
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-center">New</h3>
                     {newOrders.length > 0 ? (
                        <div className="grid gap-4">
                            {newOrders.map(order => (
                                <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                            ))}
                        </div>
                    ) : (
                        <Card className="flex flex-col items-center justify-center h-48 border-dashed">
                            <CardContent className="text-center p-6">
                                <p className="text-muted-foreground">No new orders.</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
                 <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-center">In Progress</h3>
                     {inProgressOrders.length > 0 ? (
                        <div className="grid gap-4">
                            {inProgressOrders.map(order => (
                                <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                            ))}
                        </div>
                    ) : (
                         <Card className="flex flex-col items-center justify-center h-48 border-dashed">
                            <CardContent className="text-center p-6">
                                <p className="text-muted-foreground">No orders in progress.</p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
           </ScrollArea>
        </main>
      </div>
    </div>
  );
}
