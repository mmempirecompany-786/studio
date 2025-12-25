'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { menuItems } from '@/lib/data';
import type { MenuItem, OrderItem } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/page-header';
import { cn } from '@/lib/utils';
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
  Donut
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const orderTypes = ['Dine In', 'Take Away', 'Delivery'];

const categoryIcons: Record<string, { icon: LucideIcon; color: string }> = {
  Deals: { icon: ShoppingBag, color: 'bg-red-500' },
  Pizza: { icon: Pizza, color: 'bg-orange-500' },
  Wraps: { icon: Paperclip, color: 'bg-amber-500' },
  Sandwich: { icon: Sandwich, color: 'bg-lime-500' },
  Fries: { icon: Cookie, color: 'bg-green-500' },
  Desserts: { icon: CakeSlice, color: 'bg-teal-500' },
  'Milk Shake': { icon: GlassWater, color: 'bg-cyan-500' },
  Burgers: { icon: Beef, color: 'bg-sky-500' },
  Sides: { icon: Donut, color: 'bg-indigo-500' },
  Drinks: { icon: CupSoda, color: 'bg-purple-500' },
  Shakes: { icon: IceCream, color: 'bg-fuchsia-500' },
};

const allCategories = Array.from(new Set(menuItems.map((item) => item.category)));
const sortedCategories = ['Deals', 'Pizza', 'Wraps', 'Sandwich', 'Fries', 'Desserts', 'Milk Shake', ...allCategories.filter(c => !['Deals', 'Pizza', 'Wraps', 'Sandwich', 'Fries', 'Desserts', 'Milk Shake'].includes(c))];

export default function POSPage() {
  const [activeOrderType, setActiveOrderType] = useState('Dine In');
  const [activeCategory, setActiveCategory] = useState('Deals');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(10);
  const { toast } = useToast();

  const filteredMenuItems = menuItems.filter((item) => {
    const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
    const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.menuItem.id === item.id);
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

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart((prevCart) =>
        prevCart.map((cartItem) =>
          cartItem.menuItem.id === itemId
            ? { ...cartItem, quantity: newQuantity }
            : cartItem
        )
      );
    }
  };
  
  const handleNewOrder = () => {
    setCart([]);
    setDiscount(0);
    toast({
        title: 'New Order Started',
        description: 'The cart has been cleared.',
    });
  };

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const taxAmount = (subtotal - discount) * (tax / 100);
  const grandTotal = subtotal - discount + taxAmount;

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col">
      <PageHeader title="Point of Sale">
        <div className="items-center gap-2 hidden md:flex">
          {orderTypes.map((type) => (
            <Button
              key={type}
              onClick={() => setActiveOrderType(type)}
              variant={activeOrderType === type ? 'default' : 'ghost'}
              size="sm"
            >
              {type}
            </Button>
          ))}
        </div>
      </PageHeader>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 p-4 pt-0 overflow-hidden">
        <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <div className="items-center gap-2 flex md:hidden">
              {orderTypes.map((type) => (
                <Button
                  key={type}
                  onClick={() => setActiveOrderType(type)}
                  variant={activeOrderType === type ? 'default' : 'ghost'}
                  size="sm"
                  className="flex-1"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader className="p-2">
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex space-x-2 pb-2">
                  {sortedCategories.map((category) => {
                    const Icon = categoryIcons[category]?.icon;
                    const color = categoryIcons[category]?.color || 'bg-gray-500';
                    return Icon ? (
                      <Button
                        key={category}
                        variant={activeCategory === category ? 'default' : 'secondary'}
                        onClick={() => setActiveCategory(category)}
                        className={cn(
                          "flex flex-col h-auto p-3 gap-1 aspect-square justify-center items-center shrink-0 w-24",
                           activeCategory !== category && 'shadow-inner'
                        )}
                      >
                        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center text-white", color)}>
                          <Icon className="h-7 w-7" />
                        </div>
                        <span className="text-xs mt-1 font-medium">{category}</span>
                      </Button>
                    ) : null;
                  })}
                </div>
              </ScrollArea>
            </CardHeader>
            <CardContent className="p-2 flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filteredMenuItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden cursor-pointer group" onClick={() => addToCart(item)}>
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
                        <h3 className="text-sm font-medium truncate">{item.name}</h3>
                        <p className="text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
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
                  <Link href="/orders/pending">Pending Orders</Link>
                </Button>
                <Button variant="outline" className="text-xs h-9" onClick={handleNewOrder}>New Order</Button>
                <Button asChild variant="outline" className="text-xs h-9">
                  <Link href="/orders/complete">Completed</Link>
                </Button>
              </div>
              <Button className="w-full mt-2" onClick={() => window.location.reload()}>Reload Screen</Button>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-y-auto">
              <ScrollArea className="h-full">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-2 py-1">Item</TableHead>
                      <TableHead className="px-2 py-1 w-16">Qty</TableHead>
                      <TableHead className="px-2 py-1">Price</TableHead>
                      <TableHead className="px-2 py-1 text-right">Del</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.length > 0 ? (
                      cart.map((item) => (
                        <TableRow key={item.menuItem.id}>
                          <TableCell className="font-medium truncate max-w-24 px-2 py-1">{item.menuItem.name}</TableCell>
                          <TableCell className="px-2 py-1">
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.menuItem.id, parseInt(e.target.value) || 1)}
                              className="h-8 w-14"
                            />
                          </TableCell>
                          <TableCell className="px-2 py-1">{item.menuItem.price.toFixed(2)}</TableCell>
                          <TableCell className="text-right px-2 py-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => removeFromCart(item.menuItem.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center h-24">Your cart is empty.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 p-2 mt-auto">
              <Separator />
              <div className="w-full p-2 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Total Items & Qty:</span>
                  <span>{cart.length} ({totalQuantity})</span>
                </div>
                <div className="flex justify-between">
                  <span>Sub Total:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Discount:</span>
                  <Input 
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                    className="h-8 w-20 text-right"
                  />
                </div>
                <div className="flex justify-between">
                  <span>Tax ({tax}%):</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Grand Total:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-2 w-full">
                <Button className="text-xs h-9">Save</Button>
                <Button className="text-xs h-9">Print Kitchen</Button>
                <Button className="text-xs h-9">Print Bill</Button>
              </div>
              <div className="grid grid-cols-1 gap-2 w-full">
                <Button className="col-span-1">Print Kitchen & Bill</Button>
                <Button className="bg-blue-500 hover:bg-blue-600 text-white text-lg font-bold h-12">Paid Bill</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
