
'use client';

import { useState, useEffect } from 'react';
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
import type { Order, OrderItem as OrderItemType, Table } from '@/types';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import QRCode from "react-qr-code";
import { QrCode, ChefHat, Clock, Utensils, CheckCircle, User, Armchair, Map } from 'lucide-react';
import { useAppData } from '@/lib/app-data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const OrderItemView = ({ menuItem, quantity }: OrderItemType) => (
  <div className="flex justify-between items-center text-sm">
    <span className="truncate pr-2">{menuItem.name}</span>
    <span className="font-bold">x{quantity}</span>
  </div>
);

const OrderCard = ({ order, onUpdateStatus, tables }: { order: Order; onUpdateStatus: (orderId: string, status: Order['status']) => void; tables: Table[] }) => {
  const [elapsedTime, setElapsedTime] = useState('00:00');
  const table = order.tableId ? tables.find(t => t.id === order.tableId) : null;

  useEffect(() => {
    const updateTimer = () => {
        const seconds = Math.floor((new Date().getTime() - new Date(order.createdAt).getTime()) / 1000);
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        setElapsedTime(`${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`);
    };
    
    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);
    return () => clearInterval(intervalId);
  }, [order.createdAt]);
  
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex justify-between items-start text-lg">
          <div className="grid gap-1">
             <span className="text-base">Order #{order.token}</span>
             <span className="text-xs font-mono text-muted-foreground">ID: {order.id}</span>
          </div>
           <Badge variant={order.status === 'New' ? 'destructive' : 'secondary'}>{order.status}</Badge>
        </CardTitle>
        <div className="grid gap-2 text-sm text-muted-foreground">
             {table && (
                <div className="flex items-center gap-2">
                    <Armchair className="h-4 w-4" />
                    <span>Table: {table.name} ({table.area}) - {table.status}</span>
                </div>
            )}
             {order.employeeName && (
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="capitalize">Staff: {order.employeeRole}: {order.employeeName}</span>
                </div>
            )}
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Timer: {elapsedTime}</span>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <OrderItemView key={`${item.menuItem.id}-${index}`} {...item} />
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        {order.status === 'New' && (
            <Button className="w-full" onClick={() => onUpdateStatus(order.id, 'In Progress')}>
                <Utensils className="mr-2 h-4 w-4" /> Start Cooking
            </Button>
        )}
        {order.status === 'In Progress' && (
            <Button className="w-full" onClick={() => onUpdateStatus(order.id, 'Ready')}>
                <CheckCircle className="mr-2 h-4 w-4" /> Mark as Ready
            </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default function KDSPage() {
  const { orders, setOrders, kitchens, tables } = useAppData();
  const { toast } = useToast();

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        const updatedOrders = prevOrders.map(o => 
            o.id === orderId ? { ...o, status: newStatus } : o
        );
        return updatedOrders;
    });
    toast({
        title: "Order Status Updated",
        description: `Order status changed to ${newStatus}.`,
    });
  };

  const orderStatuses: Order["status"][] = ["New", "In Progress", "Ready"];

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
                        <TabsList className="grid w-full grid-cols-3">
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
                                                    <OrderCard key={order.id} order={order} onUpdateStatus={handleUpdateStatus} tables={tables} />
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
