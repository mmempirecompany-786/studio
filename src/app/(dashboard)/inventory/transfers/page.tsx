
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import { PlusCircle, ArrowRight } from 'lucide-react';
import { useAppData } from '@/lib/app-data';
import type { InventoryTransfer } from '@/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { OrderDate } from '../../orders/pending/order-date';

const formSchema = z.object({
  inventoryItemId: z.string().min(1, 'Please select an item.'),
  quantity: z.coerce.number().positive('Quantity must be a positive number.'),
  fromLocationId: z.string().min(1, 'Please select a source location.'),
  toLocationId: z.string().min(1, 'Please select a destination location.'),
}).refine(data => data.fromLocationId !== data.toLocationId, {
    message: "Source and destination cannot be the same.",
    path: ["toLocationId"],
});

type TransferFormValues = z.infer<typeof formSchema>;

export default function InventoryTransfersPage() {
  const { 
    inventory, 
    inventoryTransfers, setInventoryTransfers,
    locations
  } = useAppData();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<TransferFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        inventoryItemId: '',
        quantity: 0,
        fromLocationId: '',
        toLocationId: '',
    },
  });

  function onSubmit(data: TransferFormValues) {
    const newTransfer: InventoryTransfer = {
        id: `tfr-${Date.now()}`,
        ...data,
        date: new Date(),
    };
    
    setInventoryTransfers(prev => [newTransfer, ...prev]);
    toast({
        title: 'Transfer Recorded',
        description: `Successfully logged the transfer of ${inventory.find(i => i.id === data.inventoryItemId)?.name}.`,
    });
    form.reset();
    setIsDialogOpen(false);
  }

  const getFullTransferInfo = (transfer: InventoryTransfer) => {
    return {
        ...transfer,
        itemName: inventory.find(i => i.id === transfer.inventoryItemId)?.name || 'Unknown Item',
        fromLocationName: locations.find(l => l.id === transfer.fromLocationId)?.name || 'Unknown Location',
        toLocationName: locations.find(l => l.id === transfer.toLocationId)?.name || 'Unknown Location',
    }
  }


  return (
    <>
      <PageHeader
        title="Inventory Transfers"
        description="Log and track the movement of stock between locations."
      >
        <Button onClick={() => setIsDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Log New Transfer
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Transfer History</CardTitle>
          <CardDescription>
            A log of all inventory movements.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventoryTransfers.map((transfer) => {
                const { itemName, fromLocationName, toLocationName } = getFullTransferInfo(transfer);
                return (
                  <TableRow key={transfer.id}>
                    <TableCell>
                      <OrderDate date={transfer.date} />
                    </TableCell>
                    <TableCell className="font-medium">{itemName}</TableCell>
                    <TableCell>{transfer.quantity}</TableCell>
                    <TableCell>{fromLocationName}</TableCell>
                    <TableCell>{toLocationName}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Log New Inventory Transfer</DialogTitle>
            <DialogDescription>
              Record a movement of stock from one location to another.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
               <FormField
                control={form.control}
                name="inventoryItemId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select an item to transfer" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {inventory.map((item) => (
                          <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quantity</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex items-center gap-2">
                <FormField
                    control={form.control}
                    name="fromLocationId"
                    render={({ field }) => (
                    <FormItem className="flex-1">
                        <FormLabel>From</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger><SelectValue placeholder="Source" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {locations.map((loc) => (
                            <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <div className="pt-8">
                    <ArrowRight className="h-5 w-5 text-muted-foreground"/>
                </div>
                <FormField
                    control={form.control}
                    name="toLocationId"
                    render={({ field }) => (
                    <FormItem className="flex-1">
                        <FormLabel>To</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger><SelectValue placeholder="Destination" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {locations.map((loc) => (
                            <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

              <DialogFooter className="pt-4">
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Log Transfer</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
