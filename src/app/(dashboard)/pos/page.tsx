'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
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

const uniqueCategories = ['All', ...Array.from(new Set(menuItems.map((item) => item.category)))];

export default function POSPage() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<'Dine In' | 'Take Away' | 'Delivery'>('Dine In');
  const [activeTab, setActiveTab] = useState('All');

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
  };

  const getSubtotal = () => {
    return cart.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
  };

  const getTotalQty = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const filteredMenuItems = activeTab === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeTab);

  return (
    <div className="h-[calc(100vh-60px)] flex flex-col p-4 gap-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-headline text-2xl font-bold">POS</h1>
          <div className="flex items-center gap-1 rounded-md bg-muted p-1">
            <Button onClick={() => setOrderType('Dine In')} variant={orderType === 'Dine In' ? 'default' : 'ghost'} size="sm">Dine In</Button>
            <Button onClick={() => setOrderType('Take Away')} variant={orderType === 'Take Away' ? 'default' : 'ghost'} size="sm">Take Away</Button>
            <Button onClick={() => setOrderType('Delivery')} variant={orderType === 'Delivery' ? 'default' : 'ghost'} size="sm">Delivery</Button>
          </div>
        </div>
        <div className="text-sm font-medium">
          Point of Sale
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Left side */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <Input placeholder="Search menu..." />
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
              {uniqueCategories.map((category) => (
                <TabsTrigger key={category} value={category} className="text-xs">{category}</TabsTrigger>
              ))}
            </TabsList>
            <TabsContent value={activeTab} className="mt-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredMenuItems.map((item) => (
                  <Card key={item.id} className="flex flex-col">
                    <CardHeader className="p-4">
                      <CardTitle className="text-sm">{item.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">${item.price.toFixed(2)}</p>
                    </CardHeader>
                    <CardFooter className="p-2 pt-0 mt-auto">
                      <Button size="sm" className="w-full" onClick={() => addToCart(item)}>Add to Cart</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right side */}
        <div className="lg:col-span-4 bg-card border rounded-lg flex flex-col">
          <div className="p-2 grid grid-cols-3 gap-2">
            <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500 text-xs h-auto py-1">Pending Orders</Button>
            <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500 text-xs h-auto py-1">New Order</Button>
            <Button variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-500 text-xs h-auto py-1">Completed Orders</Button>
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
                    <TableCell className="text-xs">${item.menuItem.price.toFixed(2)}</TableCell>
                    <TableCell className="text-xs">{item.quantity}</TableCell>
                    <TableCell className="text-xs">${(item.menuItem.price * item.quantity).toFixed(2)}</TableCell>
                    <TableCell>
                      <Button size="icon" variant="ghost" className="h-6 w-6 text-destructive" onClick={() => deleteFromCart(item.menuItem.id)}>
                        <Trash2 className="h-3 w-3" />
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
              <span>Total Amount: ${getSubtotal().toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button className="bg-green-500 hover:bg-green-600 text-white text-xs h-auto py-2">Save Order</Button>
              <Button className="bg-green-500 hover:bg-green-600 text-white text-xs h-auto py-2">Print Kitchen</Button>
              <Button className="bg-green-500 hover:bg-green-600 text-white text-xs h-auto py-2">Print Bill</Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-green-500 hover:bg-green-600 text-white col-span-1 text-xs h-auto py-2">Print Kitchen & Bill</Button>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white col-span-1 text-xs h-auto py-2">Paid Bill</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
