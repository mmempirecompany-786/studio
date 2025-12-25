'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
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
import { Clock, ChefHat, Flame, IceCream } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { defaultSettings } from '../settings/voice/page';

function OrderTimer({
  createdAt,
  onOverdue,
  overdueMinutes,
}: {
  createdAt: Date;
  onOverdue: () => void;
  overdueMinutes: number;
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

      if (minutes >= overdueMinutes && !notificationSentRef.current) {
        onOverdue();
        notificationSentRef.current = true;
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [createdAt, onOverdue, overdueMinutes]);

  return <span>{elapsedTime}</span>;
}

const kitchens = [
    { name: 'Main Kitchen', categories: ['Pizza', 'Wraps', 'Sandwich', 'Sides', 'Deals'], icon: ChefHat },
    { name: 'Grill Station', categories: ['Burgers'], icon: Flame },
    { name: 'Desserts & Drinks', categories: ['Desserts', 'Milk Shake', 'Shakes', 'Drinks', 'Fries'], icon: IceCream },
];

export default function KDSPage() {
  const [orders, setOrders] = useState<Order[]>(
    initialOrders.filter(o => o.status === 'New' || o.status === 'In Progress')
  );
  const [selectedKitchen, setSelectedKitchen] = useState(kitchens[0].name);
  const { toast } = useToast();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // NOTE: In a real app, these settings would be fetched from a persistent store.
  const [voiceSettings, setVoiceSettings] = useState(defaultSettings);
  const overdueMinutes = voiceSettings.overdueMinutes;

  const playAudio = useCallback(async (text: string, voice: string) => {
    try {
        const { media } = await textToSpeech(text, voice);
        if (media && audioRef.current) {
            audioRef.current.src = media;
            audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
        }
    } catch (error) {
        console.error("Failed to generate or play voice notification", error);
    }
  }, []);


  const announceNewOrder = useCallback((orderId: string) => {
    if (voiceSettings.order.newOrder.enabled) {
        const message = voiceSettings.order.newOrder.message.replace('{orderId}', orderId.split('-')[1]);
        playAudio(message, voiceSettings.voice);
    }
  }, [voiceSettings, playAudio]);

  useEffect(() => {
    const newOrderPool = initialOrders.filter(o => !orders.some(existing => existing.id === o.id));
    let orderIndex = 0;

    const interval = setInterval(() => {
      if (orderIndex < newOrderPool.length) {
        const newOrder = { ...newOrderPool[orderIndex], createdAt: new Date() };
        setOrders(prevOrders => [...prevOrders, newOrder]);
        announceNewOrder(newOrder.id);
        orderIndex++;
      } else {
        clearInterval(interval);
      }
    }, 30000); 

    return () => clearInterval(interval);
  }, [orders, announceNewOrder]);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
        if (newStatus === 'Ready' || newStatus === 'Cancelled') {
            return prevOrders.filter(o => o.id !== orderId);
        }
        return prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    });

    toast({
      title: 'Order Status Updated',
      description: `Order #${orderId.split('-')[1]} marked as ${newStatus}.`,
    });
  };

  const handleOverdueOrder = useCallback((orderId: string) => {
     if (voiceSettings.order.overdueOrder.enabled) {
        const message = voiceSettings.order.overdueOrder.message
            .replace('{orderId}', orderId.split('-')[1])
            .replace('{minutes}', overdueMinutes.toString());
        playAudio(message, voiceSettings.voice);
    }
  }, [voiceSettings, overdueMinutes, playAudio]);
  
  const activeKitchenCategories = kitchens.find(k => k.name === selectedKitchen)?.categories || [];

  const kitchenOrders = orders
    .map(order => {
        const relevantItems = order.items.filter(item => activeKitchenCategories.includes(item.menuItem.category));
        if (relevantItems.length === 0) {
            return null;
        }
        return { ...order, items: relevantItems };
    })
    .filter((order): order is Order => order !== null)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());


  return (
    <div className="flex h-full flex-col">
       <audio ref={audioRef} />
      <PageHeader
        title="KDS Display"
        description="Live orders for the kitchen staff."
      >
        <Select value={selectedKitchen} onValueChange={setSelectedKitchen}>
            <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Select a kitchen" />
            </SelectTrigger>
            <SelectContent>
                {kitchens.map(kitchen => {
                    const Icon = kitchen.icon;
                    return (
                        <SelectItem key={kitchen.name} value={kitchen.name}>
                            <div className="flex items-center gap-3">
                                <Icon className="h-5 w-5 text-muted-foreground" />
                                <div className="grid">
                                    <span className="font-medium">{kitchen.name}</span>
                                    <span className="text-xs text-muted-foreground">{kitchen.categories.join(', ')}</span>
                                </div>
                            </div>
                        </SelectItem>
                    )
                })}
            </SelectContent>
        </Select>
      </PageHeader>
      
      {kitchenOrders.length > 0 ? (
        <div className="flex-1 overflow-y-auto pt-4">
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
                        <OrderTimer 
                            createdAt={order.createdAt} 
                            onOverdue={() => handleOverdueOrder(order.id)}
                            overdueMinutes={overdueMinutes} 
                        />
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
                <CardFooter className="grid grid-cols-2 gap-2">
                    {order.status === 'New' && (
                        <Button
                            onClick={() => updateOrderStatus(order.id, 'In Progress')}
                            variant="secondary"
                            className='col-span-2'
                        >
                            Start Preparing
                        </Button>
                    )}
                    {order.status === 'In Progress' && (
                        <>
                         <Button
                            onClick={() => updateOrderStatus(order.id, 'Ready')}
                            className="w-full"
                        >
                            Mark as Ready
                        </Button>
                         <Button
                            onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                            variant="destructive"
                             className="w-full"
                        >
                           Cancel
                        </Button>
                        </>
                    )}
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
              New orders for {selectedKitchen} will appear here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
