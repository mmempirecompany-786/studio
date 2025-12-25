'use client';

import { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from '@/components/ui/badge';
import {
  ArrowDownLeft,
  ArrowUpRight,
  DollarSign,
  PlusCircle,
  MinusCircle,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { Transaction } from '@/types';
import { OrderDate } from '../orders/pending/order-date';

const initialTransactions: Transaction[] = [
  { id: 'txn_1', type: 'deposit', amount: 500.00, date: new Date('2023-10-26T10:00:00Z'), status: 'Completed' },
  { id: 'txn_2', type: 'payment', amount: -25.50, date: new Date('2023-10-25T14:30:00Z'), status: 'Completed' },
  { id: 'txn_3', type: 'withdrawal', amount: -100.00, date: new Date('2023-10-24T09:00:00Z'), status: 'Pending' },
  { id: 'txn_4', type: 'deposit', amount: 200.00, date: new Date('2023-10-23T18:45:00Z'), status: 'Completed' },
  { id: 'txn_5', type: 'payment', amount: -15.75, date: new Date('2023-10-22T12:10:00Z'), status: 'Completed' },
];

const TransactionSchema = z.object({
  amount: z.coerce.number().positive('Amount must be positive.'),
});

type TransactionFormData = z.infer<typeof TransactionSchema>;

export default function WalletPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setTransactions(initialTransactions);
  }, []);

  const form = useForm<TransactionFormData>({
    resolver: zodResolver(TransactionSchema),
    defaultValues: {
      amount: 0,
    },
  });

  const currentBalance = transactions
    .filter(t => t.status === 'Completed')
    .reduce((acc, t) => acc + t.amount, 0);
    
  const handleTransaction: SubmitHandler<TransactionFormData> = (data, type) => {
    const newTransaction: Transaction = {
        id: `txn_${Date.now()}`,
        type: type as Transaction['type'],
        amount: type === 'deposit' ? data.amount : -data.amount,
        date: new Date(),
        status: 'Completed', // Simulate immediate completion for demo
    };

    setTransactions(prev => [newTransaction, ...prev]);
    toast({
        title: 'Transaction Successful',
        description: `Successfully ${type === 'deposit' ? 'added' : 'withdrew'} $${data.amount.toFixed(2)}.`,
    });

    form.reset();
    if (type === 'deposit') {
        setIsDepositOpen(false);
    } else {
        setIsWithdrawOpen(false);
    }
  };

  return (
    <>
      <PageHeader title="Wallet" description="Manage your funds and view transaction history.">
        <div className="flex gap-2">
          <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Funds
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Funds</DialogTitle>
                <DialogDescription>
                  Enter the amount you want to deposit into your wallet.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(data => handleTransaction(data, 'deposit'))} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="0.00" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Deposit</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <MinusCircle className="mr-2 h-4 w-4" />
                Withdraw
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Withdraw Funds</DialogTitle>
                <DialogDescription>
                  Enter the amount you want to withdraw from your wallet.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(data => handleTransaction(data, 'withdrawal'))} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="0.00" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                     <DialogClose asChild>
                        <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Withdraw</Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </PageHeader>
      <div className="grid gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${currentBalance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Available for immediate use.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>A log of your recent wallet activity.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {transaction.type === 'deposit' && <ArrowDownLeft className="h-4 w-4 text-green-500" />}
                        {(transaction.type === 'payment' || transaction.type === 'withdrawal') && <ArrowUpRight className="h-4 w-4 text-red-500" />}
                        <span className="capitalize">{transaction.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                      {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                    </TableCell>
                    <TableCell><OrderDate date={transaction.date} options={{ year: 'numeric', month: 'long', day: 'numeric' }} /></TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          transaction.status === 'Completed'
                            ? 'default'
                            : transaction.status === 'Pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {transaction.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
