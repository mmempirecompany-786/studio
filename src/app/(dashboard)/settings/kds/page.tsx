
'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { orders as initialOrders, tables } from "@/lib/data";
import type { Order } from "@/types";
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const OrderItemView = ({ item, quantity }: { item: Order['items'][0]['menuItem'], quantity: number }) => (
  <div className="flex justify-between items-center text-sm">
    <span className="truncate pr-2">{item.name}</span>
    <span className="font-bold">x{quantity}</span>
  </div>
);

const OrderCard = ({ order, onStatusChange }: { order: Order, onStatusChange: (orderId: string, newStatus: Order['status']) => void }) => {
  const [elapsedTime, setElapsedTime] = useState('');
  
  const tableInfo = order.tableId ? tables.find(t => t.id === order.tableId) : null;
  const orderTitle = order.orderType === 'Dine In' && tableInfo 
    ? `${tableInfo.name} (${tableInfo.area})` 
    : `${order.orderType} #${order.id.split('-')[1]}`;

  useEffect(() => {
    // Client-side only effect to calculate elapsed time
    const orderCreatedAt = new Date(order.createdAt);
    const timer = setInterval(() => {
      const now = new Date();
      const seconds = Math.floor((now.getTime() - orderCreatedAt.getTime()) / 1000);
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      setElapsedTime(`${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(timer);
  }, [order.createdAt]);
  
  const nextStatus: Record<Order['status'], Order['status'] | null> = {
    "New": "In Progress",
    "In Progress": "Ready",
    "Ready": "In Service",
    "In Service": "Delivered",
    "Delivered": null,
    "Cancelled": null,
  };

  const nextActionText: Record<Order['status'], string | null> = {
      "New": "Start Cooking",
      "In Progress": "Mark as Ready",
      "Ready": "Serve",
      "In Service": "Deliver",
      "Delivered": null,
      "Cancelled": null,
  };

  const handleNextStatus = () => {
    const newStatus = nextStatus[order.status];
    if (newStatus) {
        onStatusChange(order.id, newStatus);
    }
  };

  return (
    <Card className={cn(
      "flex flex-col",
      order.status === 'New' && "border-yellow-500",
      order.status === 'In Progress' && "border-blue-500",
    )}>
      <CardHeader className="p-4">
        <CardTitle className="flex justify-between items-center text-lg">
          <span>{orderTitle}</span>
          <span className="text-base font-mono text-muted-foreground">{elapsedTime}</span>
        </CardTitle>
        <div className="flex justify-between text-sm">
            <CardDescription>{order.customerName}</CardDescription>
            {order.employeeName && <CardDescription>By: {order.employeeName}</CardDescription>}
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-4 space-y-3 flex-1 overflow-y-auto">
        {order.items.map(item => (
          <OrderItemView key={item.menuItem.id} item={item.menuItem} quantity={item.quantity} />
        ))}
      </CardContent>
      {nextActionText[order.status] && (
        <>
            <Separator />
            <CardFooter className="p-2">
                <Button size="sm" className="w-full" onClick={handleNextStatus}>
                    {nextActionText[order.status]}
                </Button>
            </CardFooter>
        </>
      )}
    </Card>
  );
};

export default function KDSSettingsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { toast } = useToast();
  
  useEffect(() => {
    setOrders(initialOrders);
  }, []);

  const kitchenOrderStatuses: Order["status"][] = ["New", "In Progress"];
  const kitchenOrders = orders.filter(o => kitchenOrderStatuses.includes(o.status));

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        const newOrders = prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
        const order = newOrders.find(o => o.id === orderId);
        if (order) {
            toast({
                title: 'Order Status Updated',
                description: `Order for ${order.customerName} is now "${newStatus}".`,
            });
        }
        return newOrders;
    });
  };

  return (
    <>
      <PageHeader
        title="KDS Settings"
        description="Configure your Kitchen Display System."
        backHref="/settings"
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Display & Order Settings</CardTitle>
              <CardDescription>
                Customize how orders appear on the KDS.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="show-timers" className="font-medium">Show Order Timers</Label>
                        <p className='text-sm text-muted-foreground'>Display how long each order has been active.</p>
                    </div>
                    <Switch id="show-timers" defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div className='space-y-0.5'>
                        <Label htmlFor="group-items" className="font-medium">Group Similar Items</Label>
                        <p className='text-sm text-muted-foreground'>Combine identical items from different orders.</p>
                    </div>
                    <Switch id="group-items" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sort-order">Default Sort Order</Label>
                    <Select defaultValue="newest">
                        <SelectTrigger id="sort-order" className="max-w-xs">
                            <SelectValue placeholder="Select order" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
              <Button>Save KDS Settings</Button>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>KDS Preview</CardTitle>
                    <CardDescription>A live preview of the kitchen display.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {kitchenOrders.length > 0 ? (
                            kitchenOrders.map(order => (
                                <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm h-96">
                                <h3 className="text-2xl font-bold tracking-tight">No Active Orders</h3>
                                <p className="text-sm text-muted-foreground">
                                    There are no new or in-progress orders for the kitchen.
                                </p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
