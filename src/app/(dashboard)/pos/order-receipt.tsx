
'use client';

import React, { useEffect, useState } from 'react';
import type { OrderItem } from '@/types';

interface OrderReceiptProps {
  cart: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  orderToken?: string;
}

export const OrderReceipt = React.forwardRef<HTMLDivElement, OrderReceiptProps>(
  ({ cart, subtotal, tax, total, orderToken }, ref) => {
    const [currentDate, setCurrentDate] = useState('');

    useEffect(() => {
        // Set date only on the client-side to avoid hydration mismatch
        setCurrentDate(new Date().toLocaleString());
    }, []);

    return (
      <div ref={ref} className="p-4 font-mono text-xs text-black bg-white">
        <div className="text-center mb-4">
          <h1 className="text-lg font-bold">AMPF Admin</h1>
          <p>123 Main St, Anytown, USA</p>
          <p>Tel: (123) 456-7890</p>
          <p>Order: #{orderToken || 'N/A'}</p>
          <p>{currentDate}</p>
        </div>
        <hr className="border-dashed border-black my-2" />
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">ITEM</th>
              <th className="text-center">QTY</th>
              <th className="text-right">PRICE</th>
              <th className="text-right">TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.menuItem.id}>
                <td className="text-left">{item.menuItem.name}</td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-right">${item.menuItem.price.toFixed(2)}</td>
                <td className="text-right">${(item.menuItem.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <hr className="border-dashed border-black my-2" />
        <div className="space-y-1">
            <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
                <span>Tax ({tax}%):</span>
                <span>${(subtotal * tax / 100).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-sm">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
            </div>
        </div>
        <hr className="border-dashed border-black my-2" />
        <div className="text-center mt-4">
          <p>Thank you for your visit!</p>
          <p>Please come again.</p>
        </div>
      </div>
    );
  }
);

OrderReceipt.displayName = 'OrderReceipt';
