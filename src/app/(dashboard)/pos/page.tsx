
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { menuItems, tables, orders } from '@/lib/data';
import type { MenuItem, OrderItem, Table as TableType } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Minus, Plus, Trash2, Tablet, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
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
  Grape,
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
};

const allCategories = Array.from(
  new Set(menuItems.map((item) => item.category))
);
const sortedCategories = [
  'Deals',
  'Pizza',
  'Wraps',
  'Sandwich',
  'Fries',
  'Desserts',
  'Milk Shake',
  ...allCategories.filter(
    (c) =>
      ![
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

export default function POSPage() {
  const [activeOrderType, setActiveOrderType] = useState('Dine In');
  const [activeCategory, setActiveCategory] = useState('Deals');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [tax, setTax] = useState(10);
  const { toast } = useToast();
  const [selectedArea, setSelectedArea] = useState<string | undefined>();
  const [selectedTable, setSelectedTable] = useState<string | undefined>();
  const [customerName, setCustomerName] = useState('');
  const [customerNumber, setCustomerNumber] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerLocation, setCustomerLocation] = useState('');

  const filteredMenuItems = menuItems.filter((item) => {
    const categoryMatch =
      activeCategory === 'All' || item.category === activeCategory;
    const searchMatch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const activeOrderTableIds = useMemo(() => new Set(
    orders
      .filter(order => order.status !== 'Delivered' && order.status !== 'Cancelled' && order.tableId)
      .map(order => order.tableId)
  ), []);
  
  const tablesByArea = useMemo(() => {
    return tables.reduce((acc, table) => {
        const area = table.area;
        if (!acc[area]) {
            acc[area] = [];
        }
        acc[area].push(table);
        return acc;
    }, {} as Record<string, TableType[]>);
  }, []);

  const availableAreas = Object.keys(tablesByArea);
  const tablesInSelectedArea = selectedArea ? tablesByArea[selectedArea] : [];


  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.menuItem.id === item.id
      );
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.menuItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { menuItem: item, quantity: 1 }];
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

  const handleNewOrder = () => {
    setCart([]);
    setSelectedArea(undefined);
    setSelectedTable(undefined);
    setCustomerName('');
    setCustomerNumber('');
    setCustomerAddress('');
    setCustomerLocation('');
    toast({
      title: 'New Order Started',
      description: 'The cart has been cleared.',
    });
  };

  const handleOrderTypeChange = (type: string) => {
    setActiveOrderType(type);
    setSelectedArea(undefined);
    setSelectedTable(undefined);
    setCustomerName('');
    setCustomerNumber('');
    setCustomerAddress('');
    setCustomerLocation('');
  }

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);
    setSelectedTable(undefined);
  }

  const handleAutoDetectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
          setCustomerLocation(mapsUrl);
          toast({
            title: 'Location Detected',
            description: 'Customer location has been set.',
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not detect location. Please enter manually.",
          });
        }
      );
    } else {
      toast({
        variant: "destructive",
        title: "Geolocation Not Supported",
        description: "Your browser does not support geolocation.",
      });
    }
  };

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );
  const taxAmount = (subtotal) * (tax / 100);
  const grandTotal = subtotal + taxAmount;

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col">
      <PageHeader title="Point of Sale">
        <Input
          placeholder="Search menu..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-64"
        />
      </PageHeader>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 p-4 pt-0 overflow-hidden">
        <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
          <div className="flex flex-col gap-4">
            <div className="items-center gap-2 flex">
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
             {activeOrderType === 'Dine In' && (
                <div className="grid grid-cols-2 gap-2">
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
                            {tablesInSelectedArea.map(table => {
                                const isOccupied = activeOrderTableIds.has(table.id);
                                return (
                                    <SelectItem key={table.id} value={table.id} disabled={isOccupied}>
                                        <div className="flex items-center justify-between w-full">
                                            <span>{table.name}</span>
                                            {isOccupied && <span className="text-xs text-destructive ml-2">Occupied</span>}
                                        </div>
                                    </SelectItem>
                                );
                            })}
                        </SelectContent>
                    </Select>
                </div>
              )}
               {activeOrderType === 'Take Away' && (
                <div className="space-y-1">
                  <Input 
                    id="customer-name" 
                    placeholder="Enter customer name" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
              )}
               {activeOrderType === 'Delivery' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Input id="delivery-name" placeholder="Customer Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                    <Input id="delivery-number" placeholder="Phone Number" value={customerNumber} onChange={(e) => setCustomerNumber(e.target.value)} />
                  </div>
                  <Input id="delivery-address" placeholder="Delivery Address" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} />
                   <div className="relative">
                      <Input id="delivery-location" placeholder="Location URL or Details" value={customerLocation} onChange={(e) => setCustomerLocation(e.target.value)} className="pr-10" />
                      <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={handleAutoDetectLocation}>
                          <MapPin className="h-4 w-4" />
                      </Button>
                  </div>
                </div>
              )}
          </div>
          <Card className="flex-1 flex flex-col overflow-hidden">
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
                      return Icon ? (
                        <CarouselItem key={index} className="basis-auto">
                           <Button
                              variant={activeCategory === category ? 'secondary' : 'ghost'}
                              onClick={() => setActiveCategory(category)}
                              className="justify-start gap-2"
                          >
                              <Icon className={cn("h-5 w-5", activeCategory === category ? color : 'text-muted-foreground')} />
                              <span className="text-sm font-medium">{category}</span>
                          </Button>
                        </CarouselItem>
                      ) : null;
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
          <Card className="flex-1 flex flex-col">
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
            <CardContent className="flex-1 p-2 overflow-y-auto space-y-2">
               
              <ScrollArea className="h-full">
                 {activeOrderType === 'Dine In' && cart.length > 0 && (
                  <div className="p-2 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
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
                                  {tablesInSelectedArea.map(table => {
                                      const isOccupied = activeOrderTableIds.has(table.id);
                                      return (
                                          <SelectItem key={table.id} value={table.id} disabled={isOccupied}>
                                              <div className="flex items-center justify-between w-full">
                                                  <span>{table.name}</span>
                                                  {isOccupied && <span className="text-xs text-destructive ml-2">Occupied</span>}
                                              </div>
                                          </SelectItem>
                                      );
                                  })}
                              </SelectContent>
                          </Select>
                      </div>
                      <Separator />
                  </div>
                )}
                 {activeOrderType === 'Take Away' && cart.length > 0 && (
                    <div className="p-2 space-y-2">
                        <Input
                            id="customer-name"
                            placeholder="Enter customer name"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                        />
                         <Separator />
                    </div>
                 )}
                 {activeOrderType === 'Delivery' && cart.length > 0 && (
                    <div className="p-2 space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            <Input id="delivery-name" placeholder="Customer Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
                            <Input id="delivery-number" placeholder="Phone Number" value={customerNumber} onChange={(e) => setCustomerNumber(e.target.value)} />
                        </div>
                        <Input id="delivery-address" placeholder="Delivery Address" value={customerAddress} onChange={(e) => setCustomerAddress(e.target.value)} />
                        <div className="relative">
                            <Input id="delivery-location" placeholder="Location URL or Details" value={customerLocation} onChange={(e) => setCustomerLocation(e.target.value)} className="pr-10" />
                            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={handleAutoDetectLocation}>
                                <MapPin className="h-4 w-4" />
                            </Button>
                        </div>
                        <Separator />
                    </div>
                )}

                <div className="p-2 space-y-2">
                  {cart.length > 0 ? (
                    cart.map((item) => (
                      <Card key={item.menuItem.id} className="p-2">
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
                      </Card>
                    ))
                  ) : (
                    <div className="text-center h-full flex items-center justify-center">
                      <p>Your cart is empty.</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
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
                    <Button className="text-xs h-9">Save</Button>
                    <Button className="text-xs h-9">Place Order</Button>
                    <Button className="text-xs h-9">Order &amp; Print Bill</Button>
                    <Button className="text-xs h-9">Print Bill</Button>
                </div>
                </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
