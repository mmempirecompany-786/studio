
'use client';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
import { Badge } from '@/components/ui/badge';
import { ArrowDownLeft, ArrowUpRight, DollarSign, PlusCircle, MinusCircle } from 'lucide-react';
import type { Transaction } from '@/types';

const transactions: Transaction[] = [
    { id: 'txn_1', type: 'deposit', amount: 500.00, date: new Date('2023-10-26T10:00:00Z'), status: 'Completed' },
    { id: 'txn_2', type: 'payment', amount: -25.50, date: new Date('2023-10-25T14:30:00Z'), status: 'Completed' },
    { id: 'txn_3', type: 'withdrawal', amount: -100.00, date: new Date('2023-10-24T09:00:00Z'), status: 'Pending' },
    { id: 'txn_4', type: 'deposit', amount: 200.00, date: new Date('2023-10-23T18:45:00Z'), status: 'Completed' },
    { id: 'txn_5', type: 'payment', amount: -15.75, date: new Date('2023-10-22T12:10:00Z'), status: 'Completed' },
];

export default function WalletPage() {
    const currentBalance = transactions
        .filter(t => t.status === 'Completed')
        .reduce((acc, t) => acc + t.amount, 0);

  return (
    <>
      <PageHeader title="Wallet" description="Manage your funds and view transaction history.">
        <div className="flex gap-2">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Funds
            </Button>
            <Button variant="outline">
                <MinusCircle className="mr-2 h-4 w-4" />
                Withdraw
            </Button>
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
                            {transaction.type === 'payment' && <ArrowUpRight className="h-4 w-4 text-red-500" />}
                            {transaction.type === 'withdrawal' && <ArrowUpRight className="h-4 w-4 text-yellow-500" />}
                            <span className="capitalize">{transaction.type}</span>
                        </div>
                    </TableCell>
                    <TableCell className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                        ${Math.abs(transaction.amount).toFixed(2)}
                    </TableCell>
                    <TableCell>{transaction.date.toLocaleDateString()}</TableCell>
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
