'use client';

import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

const attendanceMethods = [
    { id: '1', name: 'Live Verification', status: 'Active' },
    { id: '2', name: 'Fingerprint Scan', status: 'Active' },
];

export default function AttendanceMethodPage() {
  return (
    <>
      <PageHeader
        title="Attendance Methods"
        description="Manage the methods employees can use to clock in and out."
      >
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Method
        </Button>
      </PageHeader>
        <Card>
            <CardHeader>
                <CardTitle>Available Methods</CardTitle>
                <CardDescription>
                    A list of all enabled attendance methods.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Method Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {attendanceMethods.map(method => (
                            <TableRow key={method.id}>
                                <TableCell className="font-medium">{method.name}</TableCell>
                                <TableCell>
                                    <Badge variant={method.status === 'Active' ? 'default' : 'secondary'}>
                                        {method.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                aria-haspopup="true"
                                                size="icon"
                                                variant="ghost"
                                            >
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>Edit</DropdownMenuItem>
                                            <DropdownMenuItem>{method.status === 'Active' ? 'Disable' : 'Enable'}</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </>
  );
}
