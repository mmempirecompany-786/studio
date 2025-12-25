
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
  const { orders, setOrders, kitchens } = useAppData();

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        const orderToUpdate = prevOrders.find(o => o.id === orderId);
        if (orderToUpdate) {
            orderToUpdate.status = newStatus;
        }
        return [...prevOrders];
    });
  };

  const orderStatuses: Order["status"][] = ["New", "In Progress"];

  if (kitchens.length === 0) {
    return (
        <>
            <PageHeader
                title="Kitchen Display System"
                description="Live view of incoming orders for kitchen staff."
            />
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
                <div className="flex flex-col items-center gap-1 text-center">
                    <h3 className="text-2xl font-bold tracking-tight">No Kitchens Found</h3>
                    <p className="text-sm text-muted-foreground">
                        Please add a kitchen station in the settings to use the KDS.
                    </p>
                </div>
            </div>
        </>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-60px)]">
      <PageHeader
        title="Kitchen Display System"
        description="Live view of incoming orders for kitchen staff."
      />
      
      <main className="flex-1 -mt-8 overflow-hidden">
        <Tabs defaultValue={kitchens[0].id} className="w-full h-full flex flex-col">
            <TabsList>
                {kitchens.map(kitchen => (
                    <TabsTrigger key={kitchen.id} value={kitchen.id}>
                        <ChefHat className="mr-2 h-4 w-4" />
                        {kitchen.name}
                    </TabsTrigger>
                ))}
            </TabsList>
            {kitchens.map(kitchen => (
                <TabsContent key={kitchen.id} value={kitchen.id} className="flex-1 overflow-hidden">
                    <Tabs defaultValue="New" className="w-full h-full flex flex-col">
                        <TabsList className="grid w-full grid-cols-2">
                            {orderStatuses.map(status => (
                                <TabsTrigger key={status} value={status}>{status}</TabsTrigger>
                            ))}
                        </TabsList>
                        {orderStatuses.map(status => {
                            const filteredOrders = orders.filter(o => 
                                o.status === status &&
                                o.items.some(i => i.menuItem.kitchenId === kitchen.id)
                            );
                            return (
                                <TabsContent key={status} value={status} className="flex-1 overflow-hidden">
                                    <ScrollArea className="h-full">
                                        {filteredOrders.length > 0 ? (
                                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4">
                                                {filteredOrders.map(order => (
                                                    <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} />
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm h-96 mt-4">
                                                <h3 className="text-2xl font-bold tracking-tight">No {status} Orders</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    There are no orders with this status in {kitchen.name}.
                                                </p>
                                            </div>
                                        )}
                                    </ScrollArea>
                                </TabsContent>
                            )
                        })}
                    </Tabs>
                </TabsContent>
            ))}
        </Tabs>
      </main>
    </div>
  );
}
