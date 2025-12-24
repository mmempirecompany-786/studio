'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/page-header';
import { orders as initialOrders } from '@/lib/data';
import type { Order } from '@/types';
import { Separator } from '@/components/ui/separator';
import { Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { textToSpeech } from '@/ai/flows/text-to-speech';

function OrderTimer({
  createdAt,
  onOverdue,
}: {
  createdAt: Date;
  onOverdue: () => void;
}) {
  const [elapsedTime, setElapsedTime] = useState('');
  const notificationSentRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = now.getTime() - createdAt.getTime();

      const minutes = Math.floor(diff / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const formattedMinutes = String(minutes).padStart(2, '0');
      const formattedSeconds = String(seconds).padStart(2, '0');

      setElapsedTime(`${formattedMinutes}:${formattedSeconds}`);

      if (minutes >= 1 && !notificationSentRef.current) {
        onOverdue();
        notificationSentRef.current = true;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [createdAt, onOverdue]);

  return <span>{elapsedTime}</span>;
}


export default function KDSPage() {
  const [orders, setOrders] = useState<Order[]>(
    initialOrders.filter(o => o.status === 'New' || o.status === 'In Progress').slice(0, 2)
  );
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const announceNewOrder = async (orderId: string) => {
    try {
      const { media } = await textToSpeech(`Naya order, number ${orderId.split('-')[1]}`);
      if (media && audioRef.current) {
        audioRef.current.src = media;
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Failed to generate or play new order notification", error);
    }
  };

  useEffect(() => {
    // Simulate new orders coming in.
    const newOrderPool = initialOrders.filter(o => o.status === 'New' || o.status === 'In Progress').slice(2);
    let orderIndex = 0;

    const interval = setInterval(() => {
      if (orderIndex < newOrderPool.length) {
        const newOrder = newOrderPool[orderIndex];
        setOrders(prevOrders => [...prevOrders, newOrder]);
        announceNewOrder(newOrder.id);
        orderIndex++;
      } else {
        clearInterval(interval);
      }
    }, 15000); // Add a new order every 15 seconds

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    // In a real app, you'd call an API here.
    setOrders(prevOrders => {
        return prevOrders.filter(o => o.id !== orderId)
    });

    toast({
      title: 'Order Status Updated',
      description: `Order #${orderId.split('-')[1]} marked as ${newStatus}.`,
    });
  };

  const handleOverdueOrder = async (orderId: string) => {
    console.log(`Order ${orderId} is overdue!`);
    try {
      const { media } = await textToSpeech(`Alert: Order number ${orderId.split('-')[1]} ko 1 minute se zyada time ho gaya hai.`);
      if (media && audioRef.current) {
        audioRef.current.src = media;
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Failed to generate or play voice notification", error);
    }
  };

  const kitchenOrders = orders.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  return (
    <div className="flex h-full flex-col">
       <audio ref={audioRef} />
      <PageHeader
        title="KDS Display"
        description="Live orders for the kitchen staff."
      />
      {kitchenOrders.length > 0 ? (
        <div className="flex-1 overflow-y-auto">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {kitchenOrders.map(order => (
                <Card key={order.id} className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                    <span>Order #{order.id.split('-')[1]}</span>
                    <Badge variant={order.status === 'New' ? 'destructive' : 'secondary'}>{order.status}</Badge>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1">
                        <Clock className="h-4 w-4" />
                        <OrderTimer createdAt={order.createdAt} onOverdue={() => handleOverdueOrder(order.id)} />
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                    <Separator />
                    {order.items.map(item => (
                    <div key={item.menuItem.id} className="flex items-start justify-between text-md">
                        <div className='flex items-center gap-3'>
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg border bg-muted font-semibold">
                                {item.quantity}x
                            </span>
                            <span className="font-medium">{item.menuItem.name}</span>
                        </div>
                        
                    </div>
                    ))}
                </CardContent>
                <CardFooter className="grid grid-cols-1 gap-2">
                    <Button
                        onClick={() => updateOrderStatus(order.id, 'Ready')}
                    >
                        Ready
                    </Button>
                </CardFooter>
                </Card>
            ))}
            </div>
        </div>
        ) : (
        <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight">No Active Orders</h2>
            <p className="text-muted-foreground">
              New orders will appear here as they come in.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
