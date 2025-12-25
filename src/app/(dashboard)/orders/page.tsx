
'use client';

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
import { orders as initialOrders } from "@/lib/data";
import type { Order } from "@/types";
import { useEffect, useState } from "react";

const OrderCard = ({ order }: { order: Order }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex justify-between items-center text-lg">
        <span>Order #{order.id.split('-')[1]}</span>
        <span className="text-base font-medium text-muted-foreground">${order.total.toFixed(2)}</span>
      </CardTitle>
       <div className="flex justify-between text-sm">
            <CardDescription>{order.customerName}</CardDescription>
            {order.employeeName && <CardDescription>By: {order.employeeName}</CardDescription>}
        </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        {order.items.map(item => (
          <div key={item.menuItem.id} className="flex justify-between text-sm">
            <span className="truncate pr-2">{item.menuItem.name}</span>
            <span className="text-muted-foreground">x{item.quantity}</span>
          </div>
        ))}
      </div>
    </CardContent>
    <CardFooter>
        <Button size="sm" className="w-full">Update Status</Button>
    </CardFooter>
  </Card>
);

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // Load orders on client-side to prevent hydration mismatch on dates
    setOrders(initialOrders);
  }, []);

  const orderStatuses: Order["status"][] = ["New", "In Progress", "Ready", "In Service", "Delivered", "Cancelled"];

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
