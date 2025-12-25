
'use client';

import { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import type { Order } from "@/types";
import { useAppData } from "@/lib/app-data";
import { useToast } from "@/hooks/use-toast";
import { Utensils, CheckCircle, Ship, BellRing, Check, Armchair, Clock, User, Fingerprint } from "lucide-react";
import { Badge } from "@/components/ui/badge";


export default function OrdersPage() {
  const { orders, setOrders, tables } = useAppData();
  const { toast } = useToast();

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => 
        prevOrders.map(o => 
            o.id === orderId ? { ...o, status: newStatus } : o
        )
    );
    toast({
        title: "Order Status Updated",
        description: `Order #${orderId.split('-')[1]} moved to ${newStatus}.`,
    });
  };

  const OrderCard = ({ order }: { order: Order }) => {
    const table = useMemo(() => tables.find(t => t.id === order.tableId), [order.tableId, tables]);
    const [elapsedTime, setElapsedTime] = useState('00:00');

    useEffect(() => {
        const updateTimer = () => {
            const seconds = Math.floor((new Date().getTime() - new Date(order.createdAt).getTime()) / 1000);
            if (seconds < 0) return;
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            setElapsedTime(`${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`);
        };
        
        updateTimer();
        const intervalId = setInterval(updateTimer, 1000);
        return () => clearInterval(intervalId);
    }, [order.createdAt]);


    const nextActions: Partial<Record<Order['status'], JSX.Element>> = {
      'New': (
        <Button size="sm" className="w-full" onClick={() => handleUpdateStatus(order.id, 'In Progress')}>
          <Utensils className="mr-2 h-4 w-4" /> Start Cooking
        </Button>
      ),
      'In Progress': (
        <Button size="sm" className="w-full" onClick={() => handleUpdateStatus(order.id, 'Ready')}>
          <CheckCircle className="mr-2 h-4 w-4" /> Mark as Ready
        </Button>
      ),
      'Ready': (
        order.orderType === 'Dine In' ? (
          <Button size="sm" className="w-full" onClick={() => handleUpdateStatus(order.id, 'Served')}>
            <BellRing className="mr-2 h-4 w-4" /> Serve
          </Button>
        ) : (
          <Button size="sm" className="w-full" onClick={() => handleUpdateStatus(order.id, 'Delivered')}>
            <Ship className="mr-2 h-4 w-4" /> Mark as Delivered
          </Button>
        )
      ),
      'Served': (
         <Button size="sm" className="w-full" onClick={() => handleUpdateStatus(order.id, 'Delivered')}>
            <Check className="mr-2 h-4 w-4" /> Mark as Delivered
          </Button>
      )
    };

    return (
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex justify-between items-start text-lg">
            <div className="grid gap-1">
                <span className="text-base">Order #{order.id.split('-')[1]}</span>
                <span className="text-xs font-mono text-muted-foreground">Token: {order.token}</span>
            </div>
             <Badge variant={order.status === 'New' ? 'destructive' : 'secondary'}>{order.status}</Badge>
          </CardTitle>
          <div className="grid gap-2 text-sm text-muted-foreground">
             {table && (
                <div className="flex items-center gap-2">
                    <Armchair className="h-4 w-4" />
                    <span>{table.name} ({table.area})</span>
                </div>
            )}
             {order.employeeName && (
                <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="capitalize">{order.employeeRole}: {order.employeeName}</span>
                </div>
            )}
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>Timer: {elapsedTime}</span>
            </div>
            <div className="flex justify-between text-sm pt-1">
                <CardDescription>{order.customerName}</CardDescription>
                <CardDescription>${order.total.toFixed(2)}</CardDescription>
            </div>
        </div>
        </CardHeader>
        <CardContent className="flex-1">
          <div className="space-y-2">
            {order.items.map(item => (
              <div key={item.menuItem.id} className="flex justify-between text-sm">
                <span className="truncate pr-2">{item.menuItem.name}</span>
                <span className="text-muted-foreground">x{item.quantity}</span>
              </div>
            ))}
          </div>
        </CardContent>
        {nextActions[order.status] && (
            <CardFooter>
                {nextActions[order.status]}
            </CardFooter>
        )}
      </Card>
    );
  };


  const orderStatuses: Order["status"][] = ["New", "In Progress", "Ready", "Served", "Delivered", "Cancelled"];

  return (
    <>
      <PageHeader
        title="Order Tracking"
        description="View and manage customer orders in real-time."
      />
      <Tabs defaultValue="New" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 h-auto">
          {orderStatuses.map(status => (
             <TabsTrigger key={status} value={status}>{status}</TabsTrigger>
          ))}
        </TabsList>
        {orderStatuses.map(status => {
            const filteredOrders = orders.filter(o => o.status === status);
            return (
                <TabsContent key={status} value={status}>
                    {filteredOrders.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
                            {filteredOrders.map(order => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm h-96 mt-4">
                            <h3 className="text-2xl font-bold tracking-tight">No {status} Orders</h3>
                            <p className="text-sm text-muted-foreground">
                                There are no orders with this status right now.
                            </p>
                        </div>
                    )}
                </TabsContent>
            )
        })}
      </Tabs>
    </>
  );
}
