
'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import type { MenuItem, OrderItem, Table as TableType, Order } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Minus, Plus, Trash2, Mic, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pizza,
  Beef,
  Cookie,
  CupSoda,
  IceCream,
  Sandwich,
  type LucideIcon,
  ShoppingBag,
  Paperclip,
  GlassWater,
  CakeSlice,
  Donut,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useAppData } from '@/lib/app-data';
import { OrderReceipt } from './order-receipt';
import { useReactToPrint } from 'react-to-print';
import { processVoiceOrder } from '@/ai/flows/process-voice-order';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const orderTypes = ['Dine In', 'Take Away', 'Delivery'];

const categoryIcons: Record<string, { icon: LucideIcon; color: string }> = {
  Deals: { icon: ShoppingBag, color: 'text-red-500' },
  Pizza: { icon: Pizza, color: 'text-orange-500' },
  Wraps: { icon: Paperclip, color: 'text-amber-500' },
  Sandwich: { icon: Sandwich, color: 'text-lime-500' },
  Fries: { icon: Cookie, color: 'text-green-500' },
  Desserts: { icon: CakeSlice, color: 'text-teal-500' },
  'Milk Shake': { icon: GlassWater, color: 'text-cyan-500' },
  Burgers: { icon: Beef, color: 'text-sky-500' },
  Sides: { icon: Donut, color: 'text-indigo-500' },
  Drinks: { icon: CupSoda, color: 'text-purple-500' },
  Shakes: { icon: IceCream, color: 'text-fuchsia-500' },
  Shawarma: { icon: Pizza, color: 'text-orange-500' },
  Paratha: { icon: Donut, color: 'text-indigo-500' },
  Soups: { icon: CupSoda, color: 'text-purple-500' },
  'Fried Chicken': { icon: Beef, color: 'text-sky-500' },
  Platters: { icon: Sandwich, color: 'text-lime-500' },
  Pasta: { icon: Cookie, color: 'text-green-500' },
};

// Function to generate a short, random numeric token
const generateOrderToken = () => {
    return String(Math.floor(100000 + Math.random() * 900000));
};

export default function POSPage() {
  const { initialMenuItems, tables, employees, orders, setOrders, getNextOrderId } = useAppData();
  const [activeOrderType, setActiveOrderType] = useState('Dine In');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [currentOrderToken, setCurrentOrderToken] = useState<string | undefined>();
  const [tax] = useState(10);
  const { toast } = useToast();
  const [selectedArea, setSelectedArea] = useState<string | undefined>();
  const [selectedTable, setSelectedTable] = useState<string | undefined>();
  const [customerName, setCustomerName] = useState('');
  const [customerNumber, setCustomerNumber] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  const currentUser = employees[0];

  const receiptRef = useRef(null);
  const handlePrint = useReactToPrint({
      content: () => receiptRef.current,
  });
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    if (isClient) {
      setCurrentOrderToken(generateOrderToken());
    }
  }, [isClient]);

  const subtotal = useMemo(() => cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  ), [cart]);
  const taxAmount = useMemo(() => subtotal * (tax / 100), [subtotal, tax]);
  const grandTotal = useMemo(() => subtotal + taxAmount, [subtotal, taxAmount]);

  const allCategories = ['All', ...Array.from(
    new Set(initialMenuItems.map((item) => item.category))
  )];
  const sortedCategories = [
    'All',
    'Deals',
    'Pizza',
    'Wraps',
    'Sandwich',
    'Fries',
    'Desserts',
    'Milk Shake',
    ...allCategories.filter(
      (c) =>
        !['All',
          'Deals',
          'Pizza',
          'Wraps',
          'Sandwich',
          'Fries',
          'Desserts',
          'Milk Shake',
        ].includes(c)
    ),
  ];

  useEffect(() => {
    const flattenedItems: MenuItem[] = [];
    initialMenuItems.forEach(item => {
      if (item.variations && item.variations.length > 0) {
        item.variations.forEach(variation => {
          flattenedItems.push({
            ...item,
            id: `${item.id}-${variation.name.toLowerCase()}`,
            name: `${item.name} (${variation.name})`,
            price: variation.price,
            variations: undefined, 
          });
        });
      } else {
        flattenedItems.push(item);
      }
    });
    setMenuItems(flattenedItems);

    // Speech Recognition setup
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            toast({ variant: 'destructive', title: 'Voice Error', description: event.error });
            setIsListening(false);
        };
        recognition.onresult = async (event: any) => {
            const command = event.results[0][0].transcript;
            console.log('Voice command:', command);
            setIsProcessing(true);
            try {
                const simplifiedMenuItems = flattenedItems.map(item => ({ id: item.id, name: item.name, category: item.category, price: item.price }));
                const result = await processVoiceOrder({ command, menuItems: simplifiedMenuItems });

                if (result && result.items.length > 0) {
                    result.items.forEach(item => {
                        const menuItem = flattenedItems.find(mi => mi.id === item.menuItemId);
                        if (menuItem) {
                            addToCart(menuItem, item.quantity);
                        }
                    });
                    toast({ title: 'Items Added', description: `${result.items.map(i => i.name).join(', ')} added to cart.` });
                } else {
                    toast({ variant: 'destructive', title: 'No items found', description: 'Could not recognize items in your command.' });
                }
            } catch (error) {
                console.error('Failed to process voice order', error);
                toast({ variant: 'destructive', title: 'AI Error', description: 'Failed to process voice command.' });
            } finally {
                setIsProcessing(false);
            }
        };
        recognitionRef.current = recognition;
    }

  }, [initialMenuItems, toast]);

  const filteredMenuItems = menuItems.filter((item) => {
    const categoryMatch =
      activeCategory === 'All' || item.category === activeCategory;
    const searchMatch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });
  
  const tablesByArea = useMemo(() => {
    return tables.reduce((acc, table) => {
        const area = table.area;
        if (!acc[area]) {
            acc[area] = [];
        }
        acc[area].push(table);
        return acc;
    }, {} as Record<string, TableType[]>);
  }, [tables]);

  const availableAreas = Object.keys(tablesByArea);
  const tablesInSelectedArea = selectedArea ? tablesByArea[selectedArea] : [];


  const addToCart = (item: MenuItem, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.menuItem.id === item.id
      );
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.menuItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      } else {
        return [...prevCart, { menuItem: item, quantity }];
      }
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.filter((cartItem) => cartItem.menuItem.id !== itemId)
    );
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCart((prevCart) => {
      const newCart = prevCart
        .map((cartItem) => {
          if (cartItem.menuItem.id === itemId) {
            const newQuantity = cartItem.quantity + change;
            return newQuantity > 0
              ? { ...cartItem, quantity: newQuantity }
              : null;
          }
          return cartItem;
        })
        .filter((item): item is OrderItem => item !== null);

      return newCart;
    });
  };

  const updateNote = (itemId: string, note: string) => {
    setCart((prevCart) => 
        prevCart.map((cartItem) =>
            cartItem.menuItem.id === itemId
                ? { ...cartItem, note: note }
                : cartItem
        )
    );
  };

  const resetCart = useCallback(() => {
    setCart([]);
    setSelectedArea(undefined);
    setSelectedTable(undefined);
    setCustomerName('');
    setCustomerNumber('');
    setCustomerAddress('');
    if (isClient) {
      setCurrentOrderToken(generateOrderToken());
    }
  }, [isClient]);

  const placeOrder = useCallback((clearCart: boolean = true) => {
    if (cart.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Empty Cart',
        description: 'Please add items to the cart before placing an order.',
      });
      return null;
    }
    const newOrderIdNumber = getNextOrderId();
    const formattedOrderId = String(newOrderIdNumber).padStart(2, '0');

    const newOrder: Order = {
        id: `ORD-${newOrderIdNumber}`,
        token: currentOrderToken || generateOrderToken(),
        customerName: customerName || 'N/A',
        items: cart,
        status: 'New',
        paymentStatus: 'Unpaid',
        createdAt: new Date(),
        total: grandTotal,
        orderType: activeOrderType as any,
        tableId: selectedTable,
        employeeId: currentUser.id,
        employeeName: currentUser.name,
        employeeRole: currentUser.role,
        orderId: formattedOrderId
    };

    setOrders([newOrder, ...orders]);
    
    if (clearCart) {
        resetCart();
    }

    return newOrder;
  }, [cart, grandTotal, activeOrderType, selectedTable, currentUser, orders, setOrders, customerName, toast, getNextOrderId, currentOrderToken, resetCart]);

  const handleSaveOrder = () => {
    const newOrder = placeOrder(false); // don't clear cart
    if (newOrder) {
        toast({
            title: 'Order Saved!',
            description: `Order #${newOrder.token} has been saved but not finalized.`,
        });
    }
  }

  const handlePlaceOrder = () => {
    const newOrder = placeOrder(true);
    if (newOrder) {
        toast({
            title: 'Order Placed!',
            description: `Order #${newOrder.token} has been sent to the kitchen.`,
        });
    }
  };

  const handleOrderAndPrint = () => {
      const newOrder = placeOrder(true);
      if (newOrder) {
          toast({
              title: 'Order Placed & Printing!',
              description: `Order #${newOrder.token} has been sent to the kitchen.`,
          });
          // Wait for state to update before printing
          setTimeout(handlePrint, 100);
      }
  };

  const handlePrintBill = () => {
    if (cart.length === 0) {
        toast({
            variant: 'destructive',
            title: 'Empty Cart',
            description: 'Cannot print a bill for an empty cart.',
        });
        return;
    }
    handlePrint();
  }

  const toggleListening = () => {
    if (isListening || isProcessing) {
        recognitionRef.current?.stop();
    } else {
        if (recognitionRef.current) {
            recognitionRef.current.start();
        } else {
            toast({ variant: 'destructive', title: 'Not Supported', description: 'Speech recognition is not supported by your browser.' });
        }
    }
  };


  const handleNewOrder = () => {
    resetCart();
    toast({
      title: 'New Order Started',
      description: 'The cart has been cleared.',
    });
  };

  const handleOrderTypeChange = (type: string) => {
    setActiveOrderType(type);
    resetCart();
  }

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    setSelectedTable(undefined);
  }

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col">
      <PageHeader title="Point of Sale">
        <div className="flex items-center gap-2">
            <Input
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64"
            />
            <Button onClick={toggleListening} variant={isListening ? 'destructive' : 'outline'} size="icon" disabled={isProcessing}>
                {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                <span className="sr-only">Toggle Voice Command</span>
            </Button>
        </div>
      </PageHeader>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 p-4 pt-0 overflow-hidden">
        <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
         {isListening && (
            <Alert className="border-primary text-primary">
                <Mic className="h-4 w-4 !text-primary" />
                <AlertTitle>Listening...</AlertTitle>
                <AlertDescription>
                    Please state your order now. For example: "Add two zinger burgers and one fries".
                </AlertDescription>
            </Alert>
          )}
          <Card className="flex-1 flex flex-col overflow-hidden">
             <div className="p-2 border-b">
                <div className="flex items-center gap-2">
                    {orderTypes.map((type) => (
                        <Button
                        key={type}
                        onClick={() => handleOrderTypeChange(type)}
                        variant={activeOrderType === type ? 'default' : 'ghost'}
                        size="sm"
                        className="flex-1"
                        >
                        {type}
                        </Button>
                    ))}
                </div>
            </div>
             <div className="p-2 flex flex-col md:flex-row gap-2 border-b">
                 {activeOrderType === 'Dine In' && (
                    <div className="grid grid-cols-2 gap-2 flex-1">
                        <Select value={selectedArea} onValueChange={handleAreaChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Area" />
                            </SelectTrigger>
                            <SelectContent>
                                {availableAreas.map(area => (
                                    <SelectItem key={area} value={area}>{area}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={selectedTable} onValueChange={setSelectedTable} disabled={!selectedArea}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Table" />
                            </SelectTrigger>
                            <SelectContent>
                                {tablesInSelectedArea.map(table => (
                                     <SelectItem key={table.id} value={table.id}>
                                        <div className="flex items-center justify-between w-full">
                                            <span>{table.name}</span>
                                             <span className="text-xs text-muted-foreground ml-2">({table.status})</span>
                                        </div>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}
                {activeOrderType === 'Take Away' && (
                     <div className="flex-1">
                        <Input
                            id="customer-name"
                            placeholder="Enter customer name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                        />
                    </div>
                )}
                {activeOrderType === 'Delivery' && (
                    <div className="grid md:grid-cols-3 gap-2 flex-1">
                        <Input id="delivery-name" placeholder="Customer Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                        <Input id="delivery-number" placeholder="Phone Number" value={customerNumber} onChange={(e) => setCustomerNumber(e.target.value)} />
                        <Input id="delivery-address" placeholder="Delivery Address" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} />
                    </div>
                )}
            </div>
            <div className="border-b relative">
                <Carousel
                  opts={{
                    align: "start",
                    dragFree: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {sortedCategories.map((category, index) => {
                      const Icon = categoryIcons[category]?.icon;
                      const color = categoryIcons[category]?.color || 'text-muted-foreground';
                      return (
                        <CarouselItem key={index} className="basis-auto">
                           <Button
                              variant={activeCategory === category ? 'secondary' : 'ghost'}
                              onClick={() => setActiveCategory(category)}
                              className="justify-start gap-2"
                          >
                              {Icon && <Icon className={cn("h-5 w-5", activeCategory === category ? color : 'text-muted-foreground')} />}
                              <span className="text-sm font-medium">{category}</span>
                          </Button>
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background" />
                </Carousel>
            </div>
            <CardContent className="p-2 flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredMenuItems.map((item) => (
                    <Card
                      key={item.id}
                      className="overflow-hidden cursor-pointer group"
                      onClick={() => addToCart(item)}
                    >
                      <CardHeader className="p-0 relative">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          width={200}
                          height={200}
                          className="w-full object-cover aspect-square"
                          data-ai-hint={item.imageHint}
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                      </CardHeader>
                      <CardContent className="p-2 text-center">
                        <h3 className="text-sm font-medium truncate">
                          {item.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          ${item.price.toFixed(2)}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4 overflow-hidden">
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader className="p-2">
              <div className="grid grid-cols-3 gap-2">
                <Button asChild variant="outline" className="text-xs h-9">
                  <Link href="/orders/pending">Pending</Link>
                </Button>
                <Button
                  variant="outline"
                  className="text-xs h-9"
                  onClick={handleNewOrder}
                >
                  New Order
                </Button>
                <Button asChild variant="outline" className="text-xs h-9">
                  <Link href="/orders/complete">Completed</Link>
                </Button>
              </div>
            </CardHeader>
            <ScrollArea className="flex-1">
                <div className="p-2 space-y-2">
                    <div className="space-y-2">
                        {cart.length > 0 ? (
                            cart.map((item) => (
                            <Card key={item.menuItem.id} className="p-2 flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                <div className="flex-1">
                                    <p className="font-medium text-sm truncate">
                                    {item.menuItem.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                    ${item.menuItem.price.toFixed(2)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => updateQuantity(item.menuItem.id, -1)}
                                    >
                                    <Minus className="h-3.5 w-3.5" />
                                    </Button>
                                    <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                                    <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => updateQuantity(item.menuItem.id, 1)}
                                    >
                                    <Plus className="h-3.5 w-3.5" />
                                    </Button>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => removeFromCart(item.menuItem.id)}
                                    >
                                    <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                                <Input 
                                    placeholder="Add a note..."
                                    className="h-8 text-xs"
                                    value={item.note || ''}
                                    onChange={(e) => updateNote(item.menuItem.id, e.target.value)}
                                />
                            </Card>
                            ))
                        ) : (
                            <div className="text-center h-full flex items-center justify-center p-4">
                                <p>Your cart is empty.</p>
                            </div>
                        )}
                    </div>
                </div>
            </ScrollArea>
            {cart.length > 0 && (
                <CardFooter className="flex flex-col gap-2 p-2 mt-auto">
                <Separator />
                <div className="w-full p-2 space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                    <span>Tax ({tax}%)</span>
                    <span>${taxAmount.toFixed(2)}</span>
                    </div>
                    <Separator className="my-2" />
                    <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                    </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-2 w-full">
                    <Button className="text-xs h-9" onClick={handleSaveOrder}>Save</Button>
                    <Button className="text-xs h-9" onClick={handlePlaceOrder}>Place Order</Button>
                    <Button className="text-xs h-9" onClick={handleOrderAndPrint}>Order &amp; Print Bill</Button>
                    <Button className="text-xs h-9" onClick={handlePrintBill}>Print Bill</Button>
                </div>
                </CardFooter>
            )}
          </Card>
        </div>
      </div>
      <div className="hidden">
        <OrderReceipt ref={receiptRef} cart={cart} tax={tax} total={grandTotal} subtotal={subtotal} orderToken={currentOrderToken} />
      </div>
    </div>
  );
}
