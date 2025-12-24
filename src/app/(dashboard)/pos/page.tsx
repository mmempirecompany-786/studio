'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/page-header';
import { menuItems } from '@/lib/data';
import type { MenuItem, OrderItem } from '@/types';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trash2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const categories = ['Deals', 'Pizza', 'AMPF Special Pizza', 'Wraps', 'Sandwich', 'Fries', 'Rice', 'Shawarma', 'Parathas', 'Burgers', 'Chicken Frieds'];

const dealsItems = menuItems.map((item, index) => ({
  ...item,
  name: `Deal ${index + 1}`,
  category: 'Deals',
  price: Math.floor(Math.random() * 3000) + 500,
}));


export default function POSPage() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<'Dine In' | 'Take Away' | 'Delivery'>('Dine In');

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
      }
      return [...prevCart, { menuItem: item, quantity: 1 }];
    });
  };

  const deleteFromCart = (itemId: string) => {
      setCart(prevCart => prevCart.filter(item => item.menuItem.id !== itemId));
  }

  const getSubtotal = () => {
    return cart.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
  };
  
  const getTotalQty = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col p-4 gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           <h1 className="font-headline text-2xl font-bold">AMPF</h1>
            <div className="flex items-center gap-1 rounded-md bg-muted p-1">
                <Button onClick={() => setOrderType('Dine In')} variant={orderType === 'Dine In' ? 'default': 'ghost'} size="sm">Dine In</Button>
                <Button onClick={() => setOrderType('Take Away')} variant={orderType === 'Take Away' ? 'default': 'ghost'} size="sm">Take Away</Button>
                <Button onClick={() => setOrderType('Delivery')} variant={orderType === 'Delivery' ? 'default': 'ghost'} size="sm">Delivery</Button>
            </div>
        </div>
        <div className="text-sm font-medium">
            POS Screen
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4 flex-1">
        {/* Left side */}
        <div className="col-span-8 flex flex-col gap-4">
           <Input placeholder="Search menu..." />
           <Tabs defaultValue="Deals" className="w-full">
                <TabsList className="grid w-full grid-cols-11 h-auto">
                    {categories.map((category) => (
                        <TabsTrigger key={category} value={category} className="text-xs">{category}</TabsTrigger>
                    ))}
                </TabsList>

                <TabsContent value="Deals" className="mt-4">
                     <div className="grid grid-cols-5 gap-4">
                        {dealsItems.slice(0, 17).map((item) => (
                            <Card key={item.id} className="flex flex-col">
                                <CardHeader className="p-4">
                                    <CardTitle className="text-sm">{item.name}</CardTitle>
                                    <p className="text-xs text-muted-foreground">Rs. {item.price}</p>
                                </CardHeader>
                                <CardFooter className="p-2 pt-0 mt-auto">
                                    <Button size="sm" className="w-full" onClick={() => addToCart(item)}>Add Deal to Cart</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
                 {categories.filter(c => c !== 'Deals').map(cat => (
                    <TabsContent key={cat} value={cat}>
                        <div className="flex h-96 items-center justify-center rounded-lg border border-dashed">
                            <p className="text-muted-foreground">No items in {cat}</p>
                        </div>
                    </TabsContent>
                 ))}
           </Tabs>
        </div>

        {/* Right side */}
        <div className="col-span-4 bg-card border rounded-lg flex flex-col">
            <div className="p-2 grid grid-cols-3 gap-2">
                <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500">Pending Orders</Button>
                <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500">New Order</Button>
                <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500">Completed Orders</Button>
            </div>
            <div className="p-2">
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white">Reload Screen</Button>
            </div>
            <div className="flex-1 p-2 overflow-y-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Qty</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cart.map(item => (
                            <TableRow key={item.menuItem.id}>
                                <TableCell className="text-xs">{item.menuItem.name}</TableCell>
                                <TableCell className="text-xs">{item.menuItem.price}</TableCell>
                                <TableCell className="text-xs">{item.quantity}</TableCell>
                                <TableCell className="text-xs">{(item.menuItem.price * item.quantity).toFixed(2)}</TableCell>
                                <TableCell>
                                    <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => deleteFromCart(item.menuItem.id)}>
                                        <Trash2 className="h-3 w-3"/>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {cart.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">
                                    No items in cart
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <Separator />
            <div className="p-2 space-y-2 mt-auto">
                <div className="flex justify-between items-center text-sm font-medium px-2 py-1 bg-muted rounded-md">
                    <span>Total Qty: {getTotalQty()}</span>
                    <span>Total Amount: Rs. {getSubtotal().toFixed(2)}</span>
                </div>
                 <div className="grid grid-cols-3 gap-2">
                    <Button className="bg-green-500 hover:bg-green-600 text-white">Save Order</Button>
                    <Button className="bg-green-500 hover:bg-green-600 text-white">Print Kitchen</Button>
                    <Button className="bg-green-500 hover:bg-green-600 text-white">Print Bill</Button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <Button className="bg-green-500 hover:bg-green-600 text-white col-span-1">Print Kitchen & Bill</Button>
                    <Button className="bg-blue-500 hover:bg-blue-600 text-white col-span-1">Paid Bill</Button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
