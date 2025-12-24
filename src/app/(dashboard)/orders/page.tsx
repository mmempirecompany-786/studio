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
import { orders } from "@/lib/data";
import type { Order } from "@/types";

const OrderCard = ({ order }: { order: Order }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex justify-between items-center">
        <span>Order #{order.id.split('-')[1]}</span>
        <span className="text-sm font-medium text-muted-foreground">${order.total.toFixed(2)}</span>
      </CardTitle>
      <CardDescription>{order.customerName}</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        {order.items.map(item => (
          <div key={item.menuItem.id} className="flex justify-between text-sm">
            <span>{item.menuItem.name}</span>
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
  const orderStatuses: Order["status"][] = ["New", "In Progress", "Ready", "In Service", "Delivered", "Cancelled"];

  return (
    <>
      <PageHeader
        title="Order Tracking"
        description="View and manage orders in real-time."
      />
      <Tabs defaultValue="New" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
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
                        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed shadow-sm h-96">
                            <h3 className="text-2xl font-bold tracking-tight">No {status} Orders</h3>
                            <p className="text-sm text-muted-foreground">
                                There are currently no orders with this status.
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
