'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PageHeader } from '@/components/page-header';
import { menuItems } from '@/lib/data';
import type { MenuItem, OrderItem } from '@/types';
import { Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const categories = [...new Set(menuItems.map((item) => item.category))];

const categoryImages: Record<string, string> = {};
categories.forEach(category => {
    const itemInCategory = menuItems.find(item => item.category === category);
    if (itemInCategory) {
        categoryImages[category] = itemInCategory.imageUrl;
    }
});

export default function POSPage() {
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  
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

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) =>
      prevCart.reduce((acc, cartItem) => {
        if (cartItem.menuItem.id === itemId) {
          if (cartItem.quantity > 1) {
            acc.push({ ...cartItem, quantity: cartItem.quantity - 1 });
          }
        } else {
          acc.push(cartItem);
        }
        return acc;
      }, [] as OrderItem[])
    );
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

  const getTax = () => {
    return getSubtotal() * 0.08; // 8% tax
  };

  const getTotal = () => {
    return getSubtotal() + getTax();
  };

  return (
    <>
      <PageHeader
        title="Point of Sale"
        description="Create and manage customer orders."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Categories</h2>
               <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex w-max space-x-4 pb-4">
                        {categories.map((category) => {
                        const imageUrl = categoryImages[category];
                        return (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? 'default' : 'outline'}
                                className="h-24 w-24 flex-col gap-2"
                                onClick={() => setSelectedCategory(category)}
                            >
                                {imageUrl && (
                                    <Image
                                        src={imageUrl}
                                        alt={category}
                                        width={40}
                                        height={40}
                                        className="rounded-md object-cover"
                                    />
                                )}
                                <span className="text-sm font-medium">{category}</span>
                            </Button>
                        );
                        })}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">{selectedCategory} Items</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {menuItems
                  .filter((item) => item.category === selectedCategory)
                  .map((item) => (
                    <Card key={item.id} className="cursor-pointer" onClick={() => addToCart(item)}>
                      <CardContent className="p-0">
                        <Image
                          alt={item.name}
                          className="aspect-square w-full rounded-t-lg object-cover"
                          height="150"
                          src={item.imageUrl}
                          width="150"
                          data-ai-hint={item.imageHint}
                        />
                      </CardContent>
                      <CardHeader className="p-4">
                          <CardTitle className="text-base">{item.name}</CardTitle>
                          <CardDescription>${item.price.toFixed(2)}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
              </div>
            </div>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Current Order</CardTitle>
              <CardDescription>Items added to this transaction.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {cart.length === 0 ? (
                <p className="text-muted-foreground text-center">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.menuItem.id} className="flex items-center justify-between">
                    <div className="grid gap-1">
                        <p className="font-medium">{item.menuItem.name}</p>
                        <p className="text-sm text-muted-foreground">${item.menuItem.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                       <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => removeFromCart(item.menuItem.id)}>-</Button>
                       <span>{item.quantity}</span>
                       <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => addToCart(item.menuItem)}>+</Button>
                       <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => deleteFromCart(item.menuItem.id)}>
                            <Trash2 className="h-4 w-4"/>
                       </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
            {cart.length > 0 && (
                <>
                <Separator className="my-4"/>
                 <CardFooter className="flex flex-col gap-4">
                    <div className="w-full flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${getSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="w-full flex justify-between">
                        <span className="text-muted-foreground">Tax (8%)</span>
                        <span>${getTax().toFixed(2)}</span>
                    </div>
                    <div className="w-full flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${getTotal().toFixed(2)}</span>
                    </div>
                    <Button className="w-full mt-4">Place Order</Button>
                 </CardFooter>
                </>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
