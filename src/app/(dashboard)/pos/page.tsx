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
import {
  Trash2,
  LayoutGrid,
  Hamburger,
  FrenchFries,
  CupSoda,
  IceCream2,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const uniqueCategories = [
  'All',
  ...Array.from(new Set(menuItems.map((item) => item.category))),
];

const categoryIcons: Record<string, { icon: LucideIcon; color: string }> = {
  All: { icon: LayoutGrid, color: 'bg-slate-500' },
  Burgers: { icon: Hamburger, color: 'bg-orange-500' },
  Sides: { icon: FrenchFries, color: 'bg-yellow-500' },
  Drinks: { icon: CupSoda, color: 'bg-blue-500' },
  Desserts: { icon: IceCream2, color: 'bg-pink-500' },
};

export default function POSPage() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<'Dine In' | 'Take Away' | 'Delivery'>('Dine In');
  const [activeCategory, setActiveCategory] = useState('All');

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
    setCart((prevCart) =>
      prevCart.filter((item) => item.menuItem.id !== itemId)
    );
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

  const filteredMenuItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="h-full flex flex-col p-4 gap-4 lg:h-[calc(100vh-60px)]">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-headline text-2xl font-bold">POS</h1>
          <div className="flex items-center gap-1 rounded-md bg-muted p-1">
            <Button
              onClick={() => setOrderType('Dine In')}
              variant={orderType === 'Dine In' ? 'default' : 'ghost'}
              size="sm"
            >
              Dine In
            </Button>
            <Button
              onClick={() => setOrderType('Take Away')}
              variant={orderType === 'Take Away' ? 'default' : 'ghost'}
              size="sm"
            >
              Take Away
            </Button>
            <Button
              onClick={() => setOrderType('Delivery')}
              variant={orderType === 'Delivery' ? 'default' : 'ghost'}
              size="sm"
            >
              Delivery
            </Button>
          </div>
        </div>
        <div className="text-sm font-medium hidden sm:block">
          Point of Sale Terminal
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Left side */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <Input placeholder="Search menu..." />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {uniqueCategories.map((category) => {
              const Icon = categoryIcons[category]?.icon || LayoutGrid;
              const color = categoryIcons[category]?.color || 'bg-gray-500';
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative aspect-video rounded-lg overflow-hidden group focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    activeCategory === category && 'ring-2 ring-primary ring-offset-2'
                  )}
                >
                  <div
                    className={cn(
                      'absolute inset-0 flex flex-col items-center justify-center gap-2 transition-transform group-hover:scale-110',
                      color
                    )}
                  >
                    <Icon className="h-8 w-8 text-white" />
                    <span className="text-white font-bold text-base text-center p-1">
                      {category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredMenuItems.map((item) => (
              <Card key={item.id} className="flex flex-col">
                <CardHeader className="p-2 sm:p-4">
                  <CardTitle className="text-sm sm:text-base leading-snug">
                    {item.name}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    ${item.price.toFixed(2)}
                  </p>
                </CardHeader>
                <CardFooter className="p-2 pt-0 mt-auto">
                  <Button
                    size="sm"
                    className="w-full text-xs sm:text-sm"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        {/* Right side */}
        <div className="lg:col-span-4 bg-card border rounded-lg flex flex-col">
          <div className="p-2 grid grid-cols-3 gap-2">
            <Button variant="outline" className="text-xs h-auto py-1">
              Pending
            </Button>
            <Button variant="outline" className="text-xs h-auto py-1">
              New
            </Button>
            <Button variant="outline" className="text-xs h-auto py-1">
              Completed
            </Button>
          </div>
          <div className="p-2">
            <Button className="w-full">Reload Screen</Button>
          </div>
          <div className="flex-1 p-2 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Del</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.map((item) => (
                  <TableRow key={item.menuItem.id}>
                    <TableCell className="text-xs font-medium truncate max-w-[100px] sm:max-w-xs">
                      {item.menuItem.name}
                    </TableCell>
                    <TableCell className="text-xs">
                      ${item.menuItem.price.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-xs">{item.quantity}</TableCell>
                    <TableCell className="text-xs">
                      ${(item.menuItem.price * item.quantity).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-6 w-6 text-destructive"
                        onClick={() => deleteFromCart(item.menuItem.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {cart.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-muted-foreground h-24"
                    >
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
              <span>Qty: {getTotalQty()}</span>
              <span>Total: ${getSubtotal().toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Button className="text-xs h-auto py-2">Save</Button>
              <Button className="text-xs h-auto py-2">Print Kitchen</Button>
              <Button className="text-xs h-auto py-2">Print Bill</Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button className="col-span-1 text-xs h-auto py-2">
                Print Kitchen & Bill
              </Button>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white col-span-1 text-xs h-auto py-2">
                Paid Bill
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
