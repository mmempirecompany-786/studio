'use client';

import { useState } from 'react';
import Image from 'next/image';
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

const orderTypes = ['Dine In', 'Take Away', 'Delivery'];
const allCategories = Array.from(new Set(menuItems.map((item) => item.category)));
const uniqueCategories = ['Deals', ...allCategories.filter(c => c !== 'Deals' && c !== 'Desserts'), 'Desserts'];


export default function POSPage() {
  const [activeOrderType, setActiveOrderType] = useState('Dine In');
  const [activeCategory, setActiveCategory] = useState('Deals');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(10); // Example tax rate

  const filteredMenuItems = menuItems.filter((item) => {
    const categoryMatch =
      activeCategory === 'All' ||
      (activeCategory === 'Deals'
        ? item.category === 'Deals'
        : item.category === activeCategory);
    const searchMatch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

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

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );
  const taxAmount = (subtotal - discount) * (tax / 100);
  const grandTotal = subtotal - discount + taxAmount;


  return (
    <div className="h-full flex flex-col">
       <PageHeader title="Point of Sale">
          <div className="flex items-center gap-2">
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
        {/* Left and Middle Column */}
        <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
          <Input
            placeholder="Search menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Card className="flex-1 flex flex-col overflow-hidden">
            <CardHeader className="p-2">
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex space-x-2 pb-2">
                  {uniqueCategories.map((category) => (
                    <Button
                      key={category}
                      variant={
                        activeCategory === category ? 'default' : 'ghost'
                      }
                      onClick={() => setActiveCategory(category)}
                      className="shrink-0"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </ScrollArea>
            </CardHeader>
            <CardContent className="p-2 flex-1 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          <Card className="flex-1 flex flex-col">
            <CardHeader className="p-2">
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" className="text-xs h-9 bg-yellow-400/80 hover:bg-yellow-400">
                  Pending Orders
                </Button>
                <Button variant="outline" className="text-xs h-9 bg-yellow-400/80 hover:bg-yellow-400">
                  New Order
                </Button>
                <Button variant="outline" className="text-xs h-9 bg-yellow-400/80 hover:bg-yellow-400">
                  Completed
                </Button>
              </div>
              <Button className="w-full mt-2">
                Reload Screen
              </Button>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-hidden">
              <ScrollArea className="h-full">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-2">Item</TableHead>
                      <TableHead className="px-2 w-16">Qty</TableHead>
                      <TableHead className="px-2">Price</TableHead>
                      <TableHead className="px-2 text-right">Del</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.length > 0 ? (
                      cart.map((item) => (
                        <TableRow key={item.menuItem.id}>
                          <TableCell className="font-medium truncate max-w-24 px-2">
                            {item.menuItem.name}
                          </TableCell>
                          <TableCell className="px-2">
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                updateQuantity(
                                  item.menuItem.id,
                                  parseInt(e.target.value) || 1
                                )
                              }
                              className="h-8 w-14"
                            />
                          </TableCell>
                          <TableCell className="px-2">
                            {item.menuItem.price.toFixed(2)}
                          </TableCell>
                          <TableCell className="text-right px-2">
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
                        <TableCell colSpan={4} className="text-center h-24">
                          Your cart is empty.
                        </TableCell>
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
                    <span>{totalQuantity}</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Total:</span>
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
                  <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                    <span>Grand Total:</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
               </div>
              <Separator />
              <div className="grid grid-cols-3 gap-2 w-full">
                <Button className="text-xs h-9 bg-green-500 hover:bg-green-600 text-white">
                  Save Order
                </Button>
                <Button className="text-xs h-9 bg-green-500 hover:bg-green-600 text-white">
                  Print Kitchen
                </Button>
                <Button className="text-xs h-9 bg-green-500 hover:bg-green-600 text-white">
                  Print Bill
                </Button>
              </div>
              <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                Print Kitchen & Bill
              </Button>
               <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold h-12">
                PAID BILL
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

    